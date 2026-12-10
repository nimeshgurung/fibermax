import { dailyGoalGrams } from '@fibermax/api-contract';
import type { TallyFood } from '@fibermax/api-contract';
import {
  emptyDayProgress,
  maxLines,
  type ColonyMeal,
  typedWordGrams,
  wellFedProgress,
} from '../onboarding.constants';
import { foodKind, wordKind } from '../food-kinds.utils';
import {
  askBeats,
  chipRestTilt,
  introBeats,
  maxMoves,
  sceneLayout,
  tallyBeats,
} from '../onboarding.motion';
import { liveWords, splitSaid } from '../onboarding.utils';
import { jump, kick, later } from './cue.utils';
import type { Cue } from './cue.utils';
import type { SceneRect, SpokenWord } from './scene.types';

const GREET_SECOND_JUMP = { after: 560, velocity: 340 } as const;
const MISSING_WORD = { width: 80, height: 43 } as const;

export function spokenWords(said: string): SpokenWord[] {
  return liveWords(said).map((piece) => ({
    key: piece.key,
    text: piece.text,
    food: null,
    hit: false,
  }));
}

const WORD_END = /[\s,.;:!?]$/;

export function typedColony(said: string): ColonyMeal[] {
  const words = liveWords(said);
  const settled = WORD_END.test(said) ? words : words.slice(0, -1);
  return settled.map((word) => {
    const kind = wordKind(word.text);
    return { kind, grams: kind < 0 ? typedWordGrams.plain : typedWordGrams.food };
  });
}

export function showAsk(cue: Cue) {
  cue.moveSheet('ask');
  cue.patch({
    pose: 'idle',
    line: maxLines.ask,
    step: 'ask',
    hint: 'Speak',
    listening: false,
    thinking: false,
    typing: false,
    words: [],
    colony: [],
    progress: emptyDayProgress,
  });
}

export async function playIntro(cue: Cue) {
  if (!(await cue.nap(introBeats.enter))) return;
  cue.moveSheet('ask');
  cue.patch({ pose: 'joy', line: maxLines.wellFed, progress: wellFedProgress });
  kick(cue, maxMoves.greetKick);
  jump(cue, maxMoves.greetJump);
  later(cue, GREET_SECOND_JUMP.after, () => {
    jump(cue, GREET_SECOND_JUMP.velocity);
  });
  if (!(await cue.nap(introBeats.onToast))) return;
  cue.patch({ pose: 'tired', line: maxLines.onToast, progress: emptyDayProgress, colony: [] });
  kick(cue, maxMoves.toastKick);
  if (!(await cue.nap(introBeats.ask))) return;
  showAsk(cue);
}

async function colourHits(cue: Cue, start: readonly SpokenWord[]): Promise<SpokenWord[] | null> {
  let words = [...start];
  if (!(await cue.nap(askBeats.afterWords))) return null;
  for (const hit of start.filter((word) => word.food !== null)) {
    words = words.map((word) => (word.key === hit.key ? { ...word, hit: true } : word));
    cue.patch({ words });
    kick(cue, maxMoves.wordHitKick);
    if (!(await cue.nap(askBeats.hitGap))) return null;
  }
  if (!(await cue.nap(askBeats.afterHits))) return null;
  return words;
}

function wordRect(cue: Cue, index: number): SceneRect {
  return (
    cue.wordRects.current[index] ?? {
      x: cue.centre - MISSING_WORD.width / 2,
      y: sceneLayout.wordsTop + sceneLayout.wordsHeight / 2,
      width: MISSING_WORD.width,
      height: MISSING_WORD.height,
    }
  );
}

function colonyMeal(food: TallyFood): ColonyMeal {
  return { grams: food.grams, kind: foodKind(food) };
}

async function liftChips(
  cue: Cue,
  foods: readonly TallyFood[],
  start: SpokenWord[],
  meals: readonly ColonyMeal[],
) {
  let words = start;
  let colony = meals;
  let total = 0;
  for (const [index, food] of foods.entries()) {
    words = words.map((word) => (word.food === index ? { ...word, gone: true } : word));
    cue.patch({ words });
    const place = {
      x: cue.centre,
      y: sceneLayout.chipColumnTop + index * sceneLayout.chipColumnGap,
      k: 1,
      rot: chipRestTilt[index % chipRestTilt.length] ?? 0,
    };
    await cue.chips.current[index]?.lift(wordRect(cue, index), place);
    if (!cue.alive()) return false;
    kick(cue, maxMoves.chipLandKick);
    total += food.grams;
    colony = [...colony, colonyMeal(food)];
    cue.patch({
      tallyGrams: total,
      progress: Math.max(emptyDayProgress, total / dailyGoalGrams),
      colony,
    });
    if (!(await cue.nap(tallyBeats.betweenChips))) return false;
  }
  return true;
}

type TallyDraft = { said: string; foods: readonly TallyFood[]; reply: string };

export async function playTally(cue: Cue, draft: TallyDraft, meals: readonly ColonyMeal[]) {
  const pieces = splitSaid(draft.said, draft.foods);
  cue.patch({
    words: pieces.map((piece) => ({
      key: piece.key,
      text: piece.text,
      food: piece.food,
      hit: false,
    })),
    step: null,
    typing: false,
    listening: false,
    thinking: false,
    line: '',
    chips: draft.foods,
  });
  if (!(await cue.frame())) return;
  const words = await colourHits(
    cue,
    pieces.map((piece) => ({ key: piece.key, text: piece.text, food: piece.food, hit: false })),
  );
  if (!words) return;
  cue.go('tally');
  cue.moveSheet('tally');
  cue.patch({ pose: 'open', picked: true, head: 'tally', tallyGrams: 0 });
  if (!(await liftChips(cue, draft.foods, words, meals))) return;
  cue.patch({ words: [], picked: false });
  if (!(await cue.nap(tallyBeats.afterChips))) return;
  cue.patch({ pose: 'tired', line: maxLines.peckish });
  kick(cue, maxMoves.peckishKick);
  if (!(await cue.nap(tallyBeats.peckish))) return;
  cue.patch({ pose: 'joy', line: draft.reply, step: 'tally' });
  jump(cue, maxMoves.winsJump);
  later(cue, tallyBeats.settleJoy, () => {
    cue.patch({ pose: 'idle' });
  });
}
