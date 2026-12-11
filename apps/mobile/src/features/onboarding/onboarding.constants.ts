import type { TallyFood, Tweak } from '@fibermax/api-contract';
import type { Profile } from '@/shared/profile';

export type Pace = Profile['pace'];

export type ColonyMeal = { grams: number; kind: number };

export const maxLines = {
  wellFed: 'Hi, I’m Max. This is me well fed.',
  onToast: 'And this is me on toast.',
  thinking: 'Hmm, let me count that up.',
  missed: 'I didn’t catch that. Shall we try again?',
  noFood: 'I haven’t heard any food yet. Let’s start again with breakfast.',
  noMic: 'No mic? No problem. Type it instead.',
  tallyTrouble: 'Sorry, I lost count for a moment. Try again, or use an example?',
  tweaksTrouble: 'My ideas went a bit fuzzy. Try again, or use an example?',
  findingWins: 'Looking for easy wins on your plate…',
  signUp: 'Save your plan and I’ll remember it.',
  signIn: 'Welcome back. Sign in and I’ll save this plan.',
  keepOne: 'Keep at least one and we’re off.',
} as const;

export const dayMeals = [
  {
    name: 'Breakfast',
    ask: 'First, what’s for breakfast?',
    again: 'I didn’t catch any food. What’s for breakfast?',
    hint: 'Porridge, toast, a banana…',
  },
  {
    name: 'Lunch',
    ask: 'And what do you have for lunch?',
    again: 'I didn’t catch any food. What’s for lunch?',
    hint: 'A sandwich, soup, leftovers…',
  },
  {
    name: 'Dinner',
    ask: 'What about dinner?',
    again: 'I didn’t catch any food. What’s for dinner?',
    hint: 'Pasta, curry, fish and chips…',
  },
  {
    name: 'Extras',
    ask: 'Anything else? Snacks, drinks, pudding?',
    again: 'I didn’t catch any food. Any snacks or drinks?',
    hint: 'Crisps, fruit, a biscuit, or nothing',
  },
] as const;

export const flowSteps = [...dayMeals.map((meal) => meal.name), 'Swaps', 'Plan'] as const;

export function mealStep(meal: number): string {
  return `${flowSteps[meal] ?? ''} · ${meal + 1} of ${flowSteps.length}`;
}

export const exampleSaid =
  'Usually porridge for breakfast, a ham sandwich at lunch, pasta for tea, and crisps in the afternoon.';

export const exampleFoods: readonly TallyFood[] = [
  { words: 'porridge', label: 'Porridge', grams: 4, group: 'grains' },
  { words: 'ham sandwich', label: 'Ham sandwich', grams: 4, group: 'grains' },
  { words: 'pasta', label: 'Pasta with tomato sauce', grams: 4, group: 'grains' },
  { words: 'crisps', label: 'Crisps', grams: 1, group: 'not-plant' },
];

export const exampleReply = 'Good news: we’ll build on what you eat.';

export const exampleTweaks: readonly Tweak[] = [
  {
    id: 'flax',
    title: 'Seeds on your porridge',
    why: 'A spoon of flaxseed or chia, and the bowl you already eat works harder.',
    grams: 3,
    group: 'nuts-seeds',
    replaces: 'Porridge',
  },
  {
    id: 'beans',
    title: 'Beans in your pasta',
    why: 'Half a tin of beans: cheap, filling, and slow-fermenting, so gentler on your gut.',
    grams: 6,
    group: 'legumes',
    replaces: 'Pasta with tomato sauce',
  },
];

export const wellFedDay: readonly ColonyMeal[] = [
  { grams: 4, kind: 0 },
  { grams: 2, kind: 15 },
  { grams: 1, kind: 16 },
  { grams: 8, kind: 10 },
  { grams: 3, kind: 9 },
  { grams: 0, kind: -1 },
  { grams: 3, kind: 13 },
  { grams: 4, kind: 14 },
];

export const wellFedProgress = 1;

export const emptyDayProgress = 0.02;
