import { tallySaidLength } from '@fibermax/api-contract';
import type { TallyFood, Tweak } from '@fibermax/api-contract';
import { useSyncExternalStore } from 'react';
import { requestTally, requestTweaks } from '@/shared/api';
import { sampleProfile, updateProfile } from '@/shared/profile';
import type { UsualFood } from '@/shared/profile';
import {
  dayMeals,
  exampleFoods,
  exampleReply,
  exampleSaid,
  exampleTweaks,
} from './onboarding.constants';
import type { Pace } from './onboarding.constants';
import { capSaid, keptTweaks, shownGrams, sumGrams } from './onboarding.utils';

type OnboardingDraft = {
  said: string;
  foods: readonly TallyFood[];
  baseGrams: number;
  reply: string;
  tweaks: readonly Tweak[] | null;
  skipped: readonly string[];
  pace: Pace;
  answers: readonly MealAnswer[];
};

type MealAnswer = { said: string; foods: readonly TallyFood[] };

type RequestStatus = 'idle' | 'loading' | 'failed';

type OnboardingState = {
  draft: OnboardingDraft;
  tally: RequestStatus;
  tweaks: RequestStatus;
};

const MOST_FOODS = 24;
const MOST_TWEAK_FOODS = 8;

function dayOf(answers: readonly MealAnswer[]) {
  const foods = answers.flatMap((answer) => answer.foods).slice(0, MOST_FOODS);
  return {
    answers,
    foods,
    said: answers
      .filter((answer) => answer.foods.length > 0)
      .map((answer) => answer.said)
      .join(' '),
    baseGrams: shownGrams(sumGrams(foods)),
  };
}

const noAnswer: MealAnswer = { said: '', foods: [] };

function withAnswer(answers: readonly MealAnswer[], meal: number, answer: MealAnswer) {
  const length = Math.max(answers.length, meal + 1);
  return Array.from({ length }, (_, index) =>
    index === meal ? answer : (answers[index] ?? noAnswer),
  );
}

const exampleDraft: OnboardingDraft = {
  ...dayOf(withAnswer([{ said: exampleSaid, foods: exampleFoods }], dayMeals.length - 1, noAnswer)),
  reply: exampleReply,
  tweaks: exampleTweaks,
  skipped: [],
  pace: sampleProfile.pace,
};

const initialState: OnboardingState = { draft: exampleDraft, tally: 'idle', tweaks: 'idle' };

let state = initialState;
let tallyAttempt = 0;
let tweaksAttempt = 0;
const DEALT_TWEAKS = 2;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setState(change: Partial<OnboardingState>) {
  state = { ...state, ...change };
  listeners.forEach((listener) => {
    listener();
  });
}

function changeDraft(change: Partial<OnboardingDraft>) {
  setState({ draft: { ...state.draft, ...change } });
}

export function useOnboardingState(): OnboardingState {
  return useSyncExternalStore(subscribe, () => state);
}

export function onboardingState(): OnboardingState {
  return state;
}

export function resetOnboarding() {
  tallyAttempt += 1;
  tweaksAttempt += 1;
  setState(initialState);
}

const nothingHeard = { foods: [] as readonly TallyFood[], reply: '' };

export async function submitMeal(said: string, meal: number): Promise<MealAnswer | null> {
  const attempt = ++tallyAttempt;
  const spoken = capSaid(said);
  setState({ tally: 'loading' });
  try {
    const tally = spoken.length < tallySaidLength.min ? nothingHeard : await requestTally(spoken);
    if (attempt !== tallyAttempt) return null;
    tweaksAttempt += 1;
    const answer = { said: spoken, foods: tally.foods };
    setState({
      tally: 'idle',
      tweaks: 'idle',
      draft: {
        ...state.draft,
        ...dayOf(withAnswer(state.draft.answers, meal, answer)),
        reply: tally.reply,
        tweaks: null,
        skipped: [],
      },
    });
    return answer;
  } catch {
    if (attempt === tallyAttempt) setState({ tally: 'failed' });
    return null;
  }
}

export function startDay() {
  tallyAttempt += 1;
  tweaksAttempt += 1;
  setState({
    tally: 'idle',
    tweaks: 'idle',
    draft: { ...state.draft, ...dayOf([]), reply: '', tweaks: null, skipped: [] },
  });
}

export type DayRow = { name: string; said: string; grams: number };

export function dayRows(answers: readonly MealAnswer[], meal: number): DayRow[] {
  let shown = 0;
  return answers.slice(0, meal + 1).map((answer, index) => {
    const through = dayOf(answers.slice(0, index + 1)).baseGrams;
    const row = { name: dayMeals[index]?.name ?? '', said: answer.said, grams: through - shown };
    shown = through;
    return row;
  });
}

export function foodsThrough(meal: number): readonly TallyFood[] {
  return dayOf(state.draft.answers.slice(0, meal + 1)).foods;
}

function tweakFoods(foods: readonly TallyFood[]): readonly TallyFood[] {
  if (foods.length <= MOST_TWEAK_FOODS) return foods;
  const plants = foods.filter((food) => food.group !== 'not-plant');
  const rest = foods.filter((food) => food.group === 'not-plant');
  return [...plants, ...rest].slice(0, MOST_TWEAK_FOODS);
}

export function fillExampleDay() {
  tallyAttempt += 1;
  tweaksAttempt += 1;
  setState({ tally: 'idle', tweaks: 'idle', draft: { ...exampleDraft, pace: state.draft.pace } });
}

export async function loadTweaks(): Promise<void> {
  if (state.draft.tweaks) return;
  const attempt = ++tweaksAttempt;
  setState({ tweaks: 'loading' });
  try {
    const dealt = (await requestTweaks(tweakFoods(state.draft.foods))).slice(0, DEALT_TWEAKS);
    const tweaks = dealt.map((tweak) => ({
      ...tweak,
      grams: Math.max(1, Math.round(tweak.grams)),
    }));
    if (attempt !== tweaksAttempt) return;
    setState({ tweaks: 'idle', draft: { ...state.draft, tweaks, skipped: [] } });
  } catch {
    if (attempt === tweaksAttempt) setState({ tweaks: 'failed' });
  }
}

export function fillExampleTweaks() {
  tweaksAttempt += 1;
  setState({
    tweaks: 'idle',
    draft: { ...state.draft, tweaks: exampleTweaks, skipped: [] },
  });
}

export function toggleTweak(id: string) {
  const { skipped } = state.draft;
  changeDraft({
    skipped: skipped.includes(id) ? skipped.filter((other) => other !== id) : [...skipped, id],
  });
}

export function choosePace(pace: Pace) {
  changeDraft({ pace });
}

function savedFoods(draft: OnboardingDraft): readonly UsualFood[] {
  if (draft.answers === exampleDraft.answers) {
    return exampleFoods.map((food, meal) => ({ ...food, meal }));
  }
  return draft.answers
    .flatMap((answer, meal) => answer.foods.map((food) => ({ ...food, meal })))
    .slice(0, MOST_FOODS);
}

export function finishOnboarding() {
  const { draft } = state;
  updateProfile({
    onboarded: true,
    said: draft.said,
    foods: savedFoods(draft),
    baseGrams: draft.baseGrams,
    tweaks: keptTweaks(draft.tweaks ?? exampleTweaks, draft.skipped),
    pace: draft.pace,
  });
}
