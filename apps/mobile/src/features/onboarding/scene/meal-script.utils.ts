import type { TallyFood } from '@fibermax/api-contract';
import { hapticForInteraction, playHaptic } from '@fibermax/design-system';
import { dailyGoalGrams } from '@fibermax/api-contract';
import {
  dayMeals,
  emptyDayProgress,
  exampleFoods,
  exampleSaid,
  maxLines,
} from '../onboarding.constants';
import { foodKind } from '../food-kinds.utils';
import { askBeats, dayStop, maxMoves } from '../onboarding.motion';
import {
  fillExampleDay,
  foodsThrough,
  onboardingState,
  resetOnboarding,
  submitMeal,
} from '../onboarding.store';
import { soundsLikeNone, sumGrams } from '../onboarding.utils';
import { kick } from './cue.utils';
import type { Cue } from './cue.utils';
import { tenth } from './feed-script.utils';
import { dealCards } from './plan-script.utils';
import { askMeal, playRound, playVerdict, showAsk, spokenWords } from './tally-script.utils';
import { playWins } from './wins-script.utils';

export type AnswerHow = 'speak' | 'type';

type Asked = { missed: number };

type Outcome = 'ask' | 'done' | 'stop';

export function listen(cue: Cue, how: AnswerHow) {
  cue.patch({ listening: true, typing: how === 'type', words: [] });
  kick(cue, maxMoves.listenKick);
}

function showTrouble(cue: Cue) {
  cue.patch({
    thinking: false,
    typing: false,
    step: 'trouble',
    trouble: 'tally',
    line: maxLines.tallyTrouble,
    words: [],
  });
  playHaptic(hapticForInteraction.failure);
}

function showThrough(cue: Cue, meal: number): number {
  const foods = foodsThrough(meal);
  const grams = tenth(sumGrams(foods));
  cue.patch({
    burst: null,
    colony: foods.map((food) => ({ grams: food.grams, kind: foodKind(food) })),
    tallyGrams: grams,
    progress: Math.max(emptyDayProgress, grams / dailyGoalGrams),
    head: foods.length > 0 ? 'tally' : 'none',
  });
  return grams;
}

async function answerMeal(cue: Cue, said: string, asked: Asked): Promise<Outcome> {
  const meal = cue.look.meal;
  const before = { meals: cue.look.colony, grams: cue.look.tallyGrams };
  cue.patch({
    listening: false,
    thinking: true,
    line: maxLines.thinking,
    words: spokenWords(said),
  });
  const answer = await submitMeal(said, meal);
  if (!cue.alive()) return 'stop';
  if (!answer) {
    showTrouble(cue);
    return 'stop';
  }
  return afterAnswer(cue, { said: answer.said, foods: answer.foods, before }, asked);
}

type Heard = { said: string; foods: readonly TallyFood[]; before: Parameters<typeof playRound>[2] };

async function afterAnswer(cue: Cue, heard: Heard, asked: Asked): Promise<Outcome> {
  const meal = cue.look.meal;
  const unclear = heard.foods.length === 0 && !soundsLikeNone(heard.said);
  if (unclear && asked.missed !== meal) {
    asked.missed = meal;
    askMeal(cue, meal, heard.before.grams, dayMeals[meal]?.again);
    playHaptic(hapticForInteraction.failure);
    return 'ask';
  }
  if (heard.foods.length > 0 && !(await playRound(cue, heard, heard.before))) return 'stop';
  if (meal + 1 >= dayMeals.length) return 'done';
  askMeal(cue, meal + 1, onboardingState().draft.baseGrams);
  return 'ask';
}

async function finishDay(cue: Cue, asked: Asked) {
  const { foods } = onboardingState().draft;
  if (foods.length === 0) {
    asked.missed = -1;
    resetOnboarding();
    showAsk(cue);
    cue.patch({ line: maxLines.noFood });
    playHaptic(hapticForInteraction.failure);
    return;
  }
  await playVerdict(cue, foods);
  if (cue.alive()) await playWins(cue);
}

export async function playAnswer(cue: Cue, said: string, asked: Asked): Promise<boolean> {
  const outcome = await answerMeal(cue, said, asked);
  if (outcome === 'done') await finishDay(cue, asked);
  return outcome === 'ask' && cue.nap(askBeats.nextQuestion);
}

function reviewMeal(cue: Cue, meal: number) {
  askMeal(cue, meal, showThrough(cue, meal));
  cue.patch({ review: true });
  cue.moveSheet(dayStop(meal));
}

export function backToMeal(cue: Cue, asked: Asked) {
  const meal = cue.look.dayKnown ? dayMeals.length - 1 : cue.look.meal - 1;
  if (meal < 0) return;
  asked.missed = -1;
  cue.go('ask');
  cue.patch({ cards: [], dayKnown: false });
  reviewMeal(cue, meal);
}

export async function forwardMeal(cue: Cue, asked: Asked) {
  const next = cue.look.meal + 1;
  const { answers, foods, tweaks } = onboardingState().draft;
  if (cue.look.step !== 'ask' || !cue.look.review) return;
  asked.missed = -1;
  if (next < answers.length && next < dayMeals.length) {
    reviewMeal(cue, next);
    return;
  }
  if (next < dayMeals.length) {
    askMeal(cue, next, showThrough(cue, next));
    return;
  }
  if (!tweaks || foods.length === 0) {
    await finishDay(cue, asked);
    return;
  }
  await playVerdict({ ...cue, nap: () => Promise.resolve(cue.alive()) }, foods);
  cue.go('tweaks');
  cue.patch({ head: 'none' });
  await dealCards(cue, onboardingState().draft);
}

export async function playExampleDay(cue: Cue) {
  showAsk(cue);
  fillExampleDay();
  cue.patch({ meal: dayMeals.length - 1 });
  const example = { said: exampleSaid, foods: exampleFoods };
  if (!(await playRound(cue, example, { meals: [], grams: 0 }))) return;
  await playVerdict(cue, exampleFoods);
  if (cue.alive()) await playWins(cue);
}
