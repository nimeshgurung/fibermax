import type { MaxMove } from '../../shared/film';
import type { FoodGlyphName } from '../../shared/food';

type Day = 'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY';

export type Dish = 'pasta' | 'bowl' | 'toast' | 'hand' | 'pan';

export type Add = { food: FoodGlyphName; family: number; dish: Dish };

export type KitchenSet = 'leaves' | 'takeaway' | 'add' | 'edamame';

export type OutShot = {
  kind: 'out';
  from: number;
  to: number;
  day: Day;
  prev: Day;
  set: KitchenSet;
  add?: Add;
};

export type InShot = { kind: 'in'; from: number; to: number; dive: boolean; max: MaxMove };

export type Shot = OutShot | InShot;

export const adds: readonly Add[] = [
  { food: 'bean', family: 2, dish: 'pasta' },
  { food: 'blueberry', family: 4, dish: 'bowl' },
  { food: 'seeds', family: 5, dish: 'toast' },
  { food: 'apple', family: 1, dish: 'hand' },
  { food: 'peas', family: 0, dish: 'pan' },
];

const week: readonly Day[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];

const ADD_START = 366;
const FIRST_OUT = 84;
const OUT = 24;
const IN = 26;

function addShots(): Shot[] {
  return adds.flatMap((add, i): Shot[] => {
    const outFrom = i === 0 ? ADD_START : ADD_START + FIRST_OUT + IN + (i - 1) * (OUT + IN);
    const outTo = outFrom + (i === 0 ? FIRST_OUT : OUT);
    const day = week[i] ?? 'MONDAY';
    const prev = i === 0 ? 'WEDNESDAY' : (week[i - 1] ?? 'MONDAY');
    return [
      { kind: 'out', from: outFrom, to: outTo, day, prev, set: 'add', add },
      { kind: 'in', from: outTo, to: outTo + IN, dive: false, max: 'conduct' },
    ];
  });
}

export const beats = {
  newMe: [10, 92],
  leaf: 122,
  every: [184, 270],
  fries: 236,
  montage: [276, 366],
  cut: [372, 446],
  daily: [478, 672],
  more: [682, 768],
  end: 772,
  total: 862,
} as const;

export const shots: readonly Shot[] = [
  { kind: 'out', from: 0, to: 96, day: 'MONDAY', prev: 'SUNDAY', set: 'leaves' },
  { kind: 'in', from: 96, to: 180, dive: true, max: 'waitHopeful' },
  { kind: 'out', from: 180, to: 228, day: 'WEDNESDAY', prev: 'MONDAY', set: 'takeaway' },
  { kind: 'in', from: 228, to: 276, dive: true, max: 'duck' },
  { kind: 'in', from: 276, to: 366, dive: false, max: 'spin' },
  ...addShots(),
  { kind: 'out', from: 676, to: 716, day: 'WEDNESDAY', prev: 'FRIDAY', set: 'edamame' },
  { kind: 'in', from: 716, to: beats.end, dive: false, max: 'cheer' },
];

export const waves: readonly number[] = [
  ...shots
    .filter((shot) => shot.kind === 'in' && shot.max === 'conduct')
    .map((shot) => shot.from + 8),
  724,
];
