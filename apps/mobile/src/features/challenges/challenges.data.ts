import type { FoodGroup } from '@fibermax/api-contract';
import type { CreatorChallenge, Friend, RainbowColour } from './challenges.types';

export const youKind = 14;
export const weeklyTarget = 30;

export const friends: readonly Friend[] = [
  { name: 'Ana', kind: 3 },
  { name: 'Jo', kind: 10 },
  { name: 'Priya', kind: 21 },
  { name: 'Kofi', kind: 6 },
  { name: 'Lena', kind: 1 },
  { name: 'Tom', kind: 13 },
];

export const leagueStart: Readonly<Record<string, number>> = {
  Ana: 16,
  Jo: 12,
  Priya: 11,
  Kofi: 10,
  Lena: 7,
  Tom: 4,
};

export const leagueClimber = 'Priya';
export const leagueClimbAfter = 7000;

export const leagueQueue: readonly string[] = [
  'red cabbage',
  'kiwi',
  'chia',
  'blueberries',
  'prunes',
  'rye bread',
  'apples',
  'edamame',
  'leeks',
  'mango',
  'beetroot',
  'asparagus',
  'sweetcorn',
  'walnuts',
  'avocado',
  'broccoli',
  'peas',
  'kale',
  'peppers',
  'oranges',
  'courgette',
  'artichoke',
  'barley',
  'quinoa',
  'pistachios',
  'radishes',
  'dates',
  'ginger',
  'parsley',
  'basil',
];

export const steadyFriendWeeks: Readonly<Record<string, readonly number[]>> = {
  Ana: [1, 1, 1, 1, 0, 1, 1],
  Jo: [1, 0, 1, 1, 0, 1, 0],
  Priya: [0, 1, 0, 1, 1, 0, 1],
  Kofi: [1, 1, 0, 0, 1, 1, 0],
  Lena: [0, 0, 0, 1, 0, 0, 1],
  Tom: [1, 0, 0, 0, 1, 0, 0],
};

export const steadyMeals: readonly { name: string; time: string; foods: readonly string[] }[] = [
  { name: 'lunch', time: '12:40', foods: ['lentils', 'spinach', 'rye bread'] },
  { name: 'dinner', time: '19:10', foods: ['beans', 'brown rice', 'avocado'] },
  { name: 'snack', time: '16:00', foods: ['pear', 'almonds'] },
];

export const gutStartTotal = 1999968;
export const gutFollowers = 12408;

export const gutMilestones: readonly (readonly [number, string])[] = [
  [1000000, 'Live Q&A'],
  [2000000, 'Recipe drop'],
  [3000000, 'Max’s new look'],
];

export const gutUnlockLines: Readonly<Record<string, string>> = {
  'Recipe drop':
    '2,000,000 plants, fed by all of you. Three new bean recipes are waiting in Ask Max.',
  'Max’s new look': 'Three million plants. Max has a new coat, and it’s yours to try.',
};

export const gutMeals: readonly (readonly string[])[] = [
  ['lentils', 'spinach', 'brown rice'],
  ['chickpeas', 'carrots', 'red cabbage'],
  ['blueberries', 'oats', 'walnuts'],
];

export const gutNextMeal: readonly string[] = ['your lunch', 'your dinner', 'a snack'];

export const gutCrowdNames: readonly string[] = [
  'Sam',
  'Ana',
  'Mei',
  'Ravi',
  'Ellie',
  'Noor',
  'Finn',
  'Aisha',
  'Leo',
  'Maya',
  'Ollie',
  'Zara',
  'Ben',
  'Ines',
  'Kai',
  'Rosa',
  'Dev',
  'Hana',
  'Luca',
  'Theo',
];

export const rainbow: readonly RainbowColour[] = [
  { id: 'purple', label: 'Purple', food: 'blueberries' },
  { id: 'yellow', label: 'Yellow', food: 'sweetcorn' },
  { id: 'orange', label: 'Orange', food: 'carrots' },
  { id: 'red', label: 'Red', food: 'raspberries' },
  { id: 'green', label: 'Green', food: 'spinach' },
  { id: 'brown', label: 'Grains', food: 'oats' },
];

export const bifidoNext: readonly string[] = [
  'leeks',
  'artichoke',
  'asparagus',
  'rye bread',
  'edamame',
  'onions',
  'garlic',
  'chicory',
];

export const beanNeed = 4;
export const beanBackfillDay = 3;
export const beanSkipTo = 5;

export const creatorChallenges: readonly CreatorChallenge[] = [
  {
    id: 'bean',
    title: 'Bean week',
    kind: 10,
    when: 'This week',
    goal: 'Beans, lentils or chickpeas on 4 days this week. Your Bifido crowd loves the bean sugars.',
    joinedCount: 8214,
    finishedCount: 3102,
    need: beanNeed,
    line: 'Four bean days. Your Bifido crowd says thank you.',
  },
  {
    id: 'rainbow',
    title: 'Eat the rainbow',
    kind: 20,
    when: 'Any one day this week',
    goal: 'All six colours in a single day. Each colour comes from different plant chemicals.',
    joinedCount: 5930,
    finishedCount: 1877,
    need: 6,
    line: 'Six colours in one day. Your microbes had a proper party.',
  },
  {
    id: 'bifido',
    title: 'Fill your Bifido set',
    kind: 5,
    when: 'From Collections · this week',
    goal: 'Five different foods that feed Bifidobacterium. Onions, leeks, beans and rye all count.',
    joinedCount: 3377,
    finishedCount: 912,
    need: 5,
    line: 'Your Bifido set is full. It’s in Collections now, with a gold rim.',
  },
];

export const foodGrams: Readonly<Record<string, number>> = {
  'red cabbage': 2,
  kiwi: 3,
  chia: 5,
  blueberries: 3,
  prunes: 3,
  'rye bread': 4,
  leeks: 2,
  asparagus: 2,
  artichoke: 5,
  'black beans': 8,
  edamame: 5,
  'sweet potato': 4,
  mango: 3,
  beetroot: 2,
  apples: 4,
  lentils: 8,
  beans: 7,
  chickpeas: 6,
  'brown rice': 3,
  avocado: 5,
  pear: 6,
  almonds: 4,
  oats: 4,
  walnuts: 2,
  spinach: 2,
  carrots: 3,
  raspberries: 4,
  sweetcorn: 3,
};

export const groupOfPlant: Readonly<Record<string, FoodGroup>> = {
  grains: 'grains',
  pulses: 'legumes',
  fruit: 'fruit',
  nuts: 'nuts-seeds',
  veg: 'vegetables',
  herbs: 'vegetables',
  mushrooms: 'vegetables',
  seaweed: 'vegetables',
};

export const groupEmoji: Readonly<Record<FoodGroup, string>> = {
  grains: '🌾',
  legumes: '🫘',
  vegetables: '🥦',
  fruit: '🍎',
  'nuts-seeds': '🌰',
  'not-plant': '🍽️',
};
