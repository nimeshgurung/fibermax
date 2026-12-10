import { dailyGoalGrams } from '@fibermax/api-contract';
import type { TallyFood, Tweak } from '@fibermax/api-contract';
import { maxLines } from '../onboarding.constants';
import { finishBeats, maxMoves, sceneLayout, tweaksBeats } from '../onboarding.motion';
import { keptTweaks, sourceFood, sumGrams, winsLine } from '../onboarding.utils';
import { jump, kick, later } from './cue.utils';
import type { Cue } from './cue.utils';
import type { ChipHandle } from './scene.types';

type PlanDraft = {
  foods: readonly TallyFood[];
  baseGrams: number;
  tweaks: readonly Tweak[] | null;
  skipped: readonly string[];
};

const GATHER_MS = 600;
const ROW_LIMIT = 350;
const CHIP_HALF = 18;
const MISSING_CHIP_WIDTH = 120;

export function gatherChips(cue: Cue, count: number): number {
  const k = sceneLayout.chipRowScale;
  const chips = cue.chips.current
    .slice(0, count)
    .filter((chip): chip is ChipHandle => chip !== null);
  const rows: ChipHandle[][] = [[]];
  let width = 0;
  for (const chip of chips) {
    const chipWidth = chip.width() * k;
    if (width && width + sceneLayout.chipRowGap + chipWidth > ROW_LIMIT) {
      rows.push([]);
      width = 0;
    }
    rows[rows.length - 1]?.push(chip);
    width += (width ? sceneLayout.chipRowGap : 0) + chipWidth;
  }
  rows.forEach((row, rowIndex) => {
    const rowWidth =
      row.reduce((total, chip) => total + chip.width() * k, 0) +
      sceneLayout.chipRowGap * (row.length - 1);
    let x = cue.centre - rowWidth / 2;
    for (const chip of row) {
      const y = sceneLayout.chipRowTop + rowIndex * sceneLayout.chipRowPitch;
      void chip.move({ x: x + (chip.width() * k) / 2, y, k, rot: 0 }, GATHER_MS);
      x += chip.width() * k + sceneLayout.chipRowGap;
    }
  });
  return (
    sceneLayout.chipRowTop +
    (rows.length - 1) * sceneLayout.chipRowPitch +
    CHIP_HALF * k +
    sceneLayout.cardTopGap
  );
}

export function openWins(cue: Cue, draft: PlanDraft) {
  cue.go('tweaks');
  cue.moveSheet('tuck');
  cue.patch({
    step: null,
    line: maxLines.findingWins,
    pose: 'open',
    thinking: true,
    head: 'grams',
    gramsTo: draft.baseGrams,
    arrow: false,
  });
  kick(cue, maxMoves.stepKick);
}

async function dealOne(cue: Cue, draft: PlanDraft, index: number, top: number): Promise<number> {
  const tweak = draft.tweaks?.[index];
  const card = cue.cards.current[index];
  if (!tweak || !card) return top;
  const chip = cue.chips.current[sourceFood(draft.foods, tweak, index)] ?? null;
  const resting = { x: cue.centre, y: sceneLayout.chipRowTop, k: sceneLayout.chipRowScale, rot: 0 };
  void chip?.pulse();
  await card.deal(
    chip?.place() ?? resting,
    chip?.width() ?? MISSING_CHIP_WIDTH,
    top,
    index % 2 ? 1 : -1,
  );
  return top + card.height() + sceneLayout.cardGap;
}

export async function dealCards(cue: Cue, draft: PlanDraft, cardTop: number) {
  const tweaks = draft.tweaks ?? [];
  cue.patch({ thinking: false, line: winsLine(tweaks.length), pose: 'open', cards: tweaks });
  if (!(await cue.frame())) return;
  let top = cardTop;
  let grams = draft.baseGrams;
  for (const [index, tweak] of tweaks.entries()) {
    top = await dealOne(cue, draft, index, top);
    if (!cue.alive()) return;
    kick(cue, maxMoves.cardKick);
    grams += tweak.grams;
    cue.patch({ arrow: true, gramsTo: grams, progress: Math.min(1, grams / dailyGoalGrams) });
    if (!(await cue.nap(tweaksBeats.betweenCards))) return;
  }
  cue.patch({ pose: 'joy', step: 'tweaks' });
  jump(cue, maxMoves.okJump);
  later(cue, tweaksBeats.settleJoy, () => {
    cue.patch({ pose: 'idle' });
  });
}

export async function openPace(cue: Cue, draft: PlanDraft) {
  cue.go('pace');
  cue.moveSheet('pace');
  cue.patch({ step: 'pace', line: maxLines.pickPace });
  kick(cue, maxMoves.stepKick);
  cue.chips.current.forEach((chip) => void chip?.fade());
  if (!(await cue.frame())) return;
  let slot = 0;
  (draft.tweaks ?? []).forEach((tweak, index) => {
    const card = cue.cards.current[index];
    if (draft.skipped.includes(tweak.id)) {
      void card?.fade();
      return;
    }
    void card?.shrink({ x: cue.centre, y: sceneLayout.miniTop + slot * sceneLayout.miniPitch });
    slot += 1;
  });
}

async function flyCards(cue: Cue, draft: PlanDraft) {
  const target = cue.planTab.current ?? { x: cue.centre, y: cue.screenHeight - 60 };
  const flying = (draft.tweaks ?? [])
    .map((tweak, index) => ({ tweak, card: cue.cards.current[index] }))
    .filter(({ tweak }) => !draft.skipped.includes(tweak.id));
  await Promise.all(
    flying.map(async ({ card }, order) => {
      if (!(await cue.nap(order * finishBeats.flightStagger))) return;
      await card?.fly(target);
      if (!cue.alive()) return;
      kick(cue, maxMoves.tabKick);
      if (order < flying.length - 1) cue.patch({ badge: true });
    }),
  );
}

export async function playFinish(cue: Cue, draft: PlanDraft, done: () => void) {
  const kept = keptTweaks(draft.tweaks ?? [], draft.skipped);
  cue.moveSheet('tuck');
  cue.patch({
    step: null,
    head: 'none',
    pose: 'joy',
    line: maxLines.saved,
    handoff: 'bar',
  });
  jump(cue, maxMoves.savedJump);
  if (!(await cue.nap(finishBeats.beforeFlight))) return;
  await flyCards(cue, draft);
  if (!(await cue.nap(finishBeats.beforeLater))) return;
  cue.patch({
    line: '',
    pose: 'idle',
    handoff: 'later',
    progress: Math.min(1, (draft.baseGrams + sumGrams(kept)) / dailyGoalGrams),
  });
  if (!(await cue.nap(finishBeats.pillsAfter))) return;
  cue.patch({ pills: true });
  if (!(await cue.nap(finishBeats.locksAfter))) return;
  for (let locked = 1; locked <= kept.length; locked += 1) {
    cue.patch({ locked });
    if (!(await cue.nap(finishBeats.lockGap))) return;
  }
  if (!(await cue.nap(finishBeats.hold))) return;
  done();
}
