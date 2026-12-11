import { dailyGoalGrams } from '@fibermax/api-contract';
import type { TallyFood } from '@fibermax/api-contract';
import {
  dayMeals,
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
import {
  fedPose,
  liveWords,
  restPose,
  splitSaid,
  sumGrams,
  verdictLine,
} from '../onboarding.utils';
import { startDay } from '../onboarding.store';
import { jump, kick, later } from './cue.utils';
import type { Cue } from './cue.utils';
import { feedMax, maxPoint, tenth } from './feed-script.utils';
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

export function askMeal(cue: Cue, meal: number, grams: number, line?: string) {
  cue.moveSheet('ask');
  cue.patch({
    meal,
    guide: true,
    pose: restPose(grams, dailyGoalGrams),
    line: line ?? dayMeals[meal]?.ask ?? '',
    step: 'ask',
    listening: false,
    thinking: false,
    typing: false,
    review: false,
    words: [],
    chips: [],
  });
}

export function showAsk(cue: Cue) {
  startDay();
  cue.patch({
    colony: [],
    burst: null,
    progress: emptyDayProgress,
    head: 'none',
    dayKnown: false,
    tallyGrams: 0,
  });
  askMeal(cue, 0, 0);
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

function chipGap(cue: Cue, count: number): number {
  const room = maxPoint(cue, 0).y - sceneLayout.chipColumnRoom - sceneLayout.chipColumnTop;
  return Math.min(sceneLayout.chipColumnGap, room / Math.max(1, count - 1));
}

async function liftChips(cue: Cue, foods: readonly TallyFood[], start: SpokenWord[]) {
  const gap = chipGap(cue, foods.length);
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
        y: sceneLayout.chipColumnTop + index * gap,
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

type Round = { said: string; foods: readonly TallyFood[] };

type Before = { meals: readonly ColonyMeal[]; grams: number };

export async function playRound(cue: Cue, round: Round, before: Before): Promise<boolean> {
  const pieces = splitSaid(round.said, round.foods);
  const spoken = pieces.map((piece) => ({
    key: piece.key,
    text: piece.text,
    food: piece.food,
    hit: false,
  }));
  cue.patch({
    words: spoken,
    step: null,
    typing: false,
    listening: false,
    thinking: false,
    line: '',
    chips: round.foods,
  });
  if (!(await cue.frame())) return false;
  const words = await colourHits(cue, spoken);
  if (!words) return false;
  cue.patch({ picked: true });
  if (!(await liftChips(cue, round.foods, words))) return false;
  cue.patch({ words: [], picked: false, head: 'tally', tallyGrams: before.grams });
  if (!(await cue.nap(tallyBeats.afterChips))) return false;
  if (!(await feedMax(cue, round.foods, before))) return false;
  cue.patch({ pose: restPose(tenth(before.grams + sumGrams(round.foods)), dailyGoalGrams) });
  return cue.nap(tallyBeats.afterMeal);
}

export async function playVerdict(cue: Cue, foods: readonly TallyFood[]) {
  const grams = tenth(sumGrams(foods));
  const pose = fedPose(grams, dailyGoalGrams);
  cue.go('tally');
  cue.patch({
    pose,
    step: null,
    listening: false,
    thinking: false,
    typing: false,
    words: [],
    chips: [],
    head: 'tally',
    dayKnown: true,
    tallyGrams: grams,
    line: verdictLine(grams, dailyGoalGrams),
  });
  if (pose === 'joy') jump(cue, maxMoves.okJump);
  else kick(cue, maxMoves.peckishKick);
  await cue.nap(tallyBeats.verdict);
}
