import { dailyGoalGrams } from '@fibermax/api-contract';
import type { TallyFood } from '@fibermax/api-contract';
import {
  emptyDayProgress,
  maxLines,
  type ColonyMeal,
  wellFedProgress,
} from '../onboarding.constants';
import {
  askBeats,
  chipRestTilt,
  introBeats,
  maxMoves,
  sceneLayout,
  tallyBeats,
} from '../onboarding.motion';
import { liveWords, splitSaid, sumGrams, verdictLine } from '../onboarding.utils';
import { jump, kick, later } from './cue.utils';
import type { Cue } from './cue.utils';
import { feedMax, tenth } from './feed-script.utils';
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

export function showAsk(cue: Cue) {
  cue.moveSheet('ask');
  cue.patch({
    pose: 'tired',
    line: maxLines.ask,
    step: 'ask',
    hint: 'Speak',
    listening: false,
    thinking: false,
    typing: false,
    words: [],
    colony: [],
    burst: null,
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

async function liftChips(cue: Cue, foods: readonly TallyFood[], start: SpokenWord[]) {
  const lifted = await Promise.all(
    foods.map(async (_, index) => {
      if (!(await cue.nap(index * tallyBeats.betweenChips))) return false;
      cue.patch({
        words: start.map((word) =>
          word.food !== null && word.food <= index ? { ...word, gone: true } : word,
        ),
      });
      const place = {
        x: cue.centre,
        y: sceneLayout.chipColumnTop + index * sceneLayout.chipColumnGap,
        k: 1,
        rot: chipRestTilt[index % chipRestTilt.length] ?? 0,
      };
      await cue.chips.current[index]?.lift(wordRect(cue, index), place);
      if (!cue.alive()) return false;
      kick(cue, maxMoves.chipLandKick);
      return true;
    }),
  );
  return lifted.every(Boolean);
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
  cue.patch({ picked: true });
  if (!(await liftChips(cue, draft.foods, words))) return;
  cue.patch({ words: [], picked: false, head: 'tally', tallyGrams: 0 });
  if (!(await cue.nap(tallyBeats.afterChips))) return;
  if (!(await feedMax(cue, draft.foods, meals))) return;
  if (!(await cue.nap(tallyBeats.afterMeal))) return;
  const grams = tenth(sumGrams(draft.foods));
  const fed = grams >= dailyGoalGrams;
  cue.patch({ pose: fed ? 'joy' : 'idle', line: verdictLine(grams, dailyGoalGrams) });
  if (fed) jump(cue, maxMoves.okJump);
  else kick(cue, maxMoves.peckishKick);
  await cue.nap(tallyBeats.verdict);
}
