import type { TallyFood, Tweak } from '@fibermax/api-contract';
import type { Profile } from '@/shared/profile';

export type Pace = Profile['pace'];

export type ColonyMeal = { grams: number; kind: number };

export const typicalDailyGrams = 16;

export const typicalTweakGrams = 4.9;

export const paceChoices = [
  { pace: 1, name: 'Gentle', line: 'Gentle. Slow and sure.' },
  { pace: 2, name: 'Steady', line: 'Steady. My favourite.' },
  { pace: 3, name: 'Keen', line: 'Keen! I like it.' },
] as const satisfies readonly { pace: Pace; name: string; line: string }[];

export const maxLines = {
  wellFed: 'Hi, I’m Max. This is me well fed.',
  onToast: 'And this is me on toast.',
  ask: 'What do you eat on a normal day?',
  thinking: 'Hmm, let me count that up.',
  missed: 'I didn’t catch that. Shall we try again?',
  noMic: 'No mic? No problem. Type it instead.',
  tallyTrouble: 'Sorry, I lost count for a moment. Try again, or use an example?',
  tweaksTrouble: 'My ideas went a bit fuzzy. Try again, or use an example?',
  findingWins: 'Looking for easy wins on your plate…',
  peckish: 'Hmm. I’m a little peckish.',
  pickPace: 'No rush. Pick a pace.',
  keepOne: 'Keep at least one and we’re off.',
  saved: 'Saved to your plan.',
} as const;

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

export const typedWordGrams = { food: 2.2, plain: 0.9 } as const;
