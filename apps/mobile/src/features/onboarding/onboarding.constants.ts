import type { FoodGroup } from '@fibermax/api-contract';
import type { Profile } from '@/shared/profile';

export type Pace = Profile['pace'];

export const typicalDailyGrams = 16;

export const fallbackGramsPerTweak = 4;

export const foodGroupFamily = {
  grains: 0,
  legumes: 1,
  vegetables: 2,
  fruit: 3,
  'nuts-seeds': 4,
  'not-plant': null,
} as const satisfies Record<FoodGroup, number | null>;

export const paceChoices = [
  { pace: 1, name: 'Gentle', line: 'Gentle. Slow and sure.' },
  { pace: 2, name: 'Steady', line: 'Steady. My favourite.' },
  { pace: 3, name: 'Keen', line: 'Keen! I like it.' },
] as const satisfies readonly { pace: Pace; name: string; line: string }[];

export const maxLines = {
  wellFed: 'Hi, I’m Max. This is me well fed.',
  onToast: 'And this is me on toast.',
  ask: 'What do you eat on a normal day?',
  typing: 'Type it the way you’d say it.',
  thinking: 'Hmm, let me count that up.',
  missed: 'I didn’t catch that. Shall we try again?',
  noMic: 'No mic? No problem. Type it instead.',
  tallyTrouble: 'Sorry, I lost count for a moment. Try again, or use an example?',
  tweaksTrouble: 'My ideas went a bit fuzzy. Try again, or use an example?',
  findingWins: 'Looking for easy wins on your plate…',
  pickPace: 'No rush. Pick a pace.',
  keepOne: 'Keep at least one and we’re off.',
  exampleReply: 'A good start. We’ll build on what you eat.',
} as const;

export const introBeats = {
  onToastAfterMs: 2300,
  askAfterMs: 2100,
} as const;

export const wellFedProgress = 1;

export const emptyDayProgress = 0.02;
