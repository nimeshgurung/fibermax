import type { TallyFood, Tweak } from '@fibermax/api-contract';
import { maxLines } from '../onboarding.constants';
import { maxMoves, sceneLayout, tweaksBeats } from '../onboarding.motion';
import { keptTweaks, sumGrams, winsLine } from '../onboarding.utils';
import { kick } from './cue.utils';
import type { Cue } from './cue.utils';
import { maxPoint, tenth } from './feed-script.utils';

type PlanDraft = {
  foods: readonly TallyFood[];
  baseGrams: number;
  tweaks: readonly Tweak[] | null;
  skipped: readonly string[];
};

export function openWins(cue: Cue) {
  cue.go('tweaks');
  cue.patch({ step: null, line: maxLines.findingWins, pose: 'idle', thinking: true, head: 'none' });
  kick(cue, maxMoves.stepKick);
}

function planGrams(draft: PlanDraft, kept: readonly Tweak[]): number {
  return tenth(draft.baseGrams + sumGrams(kept));
}

export function keptLine(draft: PlanDraft): string {
  const kept = keptTweaks(draft.tweaks ?? [], draft.skipped);
  return kept.length ? winsLine(kept.length, planGrams(draft, kept)) : maxLines.keepOne;
}

export async function dealCards(cue: Cue, draft: PlanDraft) {
  const tweaks = draft.tweaks ?? [];
  cue.patch({ thinking: false, line: '', pose: 'idle', cards: tweaks });
  if (!(await cue.frame())) return;
  const seed = { ...maxPoint(cue, sceneLayout.forkShare), k: 1, rot: 0 };
  let top = sceneLayout.cardsTop;
  for (const [index] of tweaks.entries()) {
    const card = cue.cards.current[index];
    await card?.deal(seed, sceneLayout.cardSeedWidth, top, index % 2 ? 1 : -1);
    if (!cue.alive()) return;
    top += (card?.height() ?? 0) + sceneLayout.cardGap;
    kick(cue, maxMoves.cardKick);
    if (!(await cue.nap(tweaksBeats.betweenCards))) return;
  }
  cue.patch({ pose: 'idle', step: 'tweaks', line: keptLine(draft) });
}
