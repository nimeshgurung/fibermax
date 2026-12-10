import type { FoodGroup } from '@fibermax/api-contract';
import { fixedColors } from '@fibermax/design-system';
import { microbeKindByWord } from '@/shared/meals';

export const kindByWord: readonly (readonly [string, number])[] = [
  ...microbeKindByWord,
  ['seed', 2],
  ['nut', 4],
  ['sandwich', 23],
  ['crisp', -1],
];

export const kindByTweakId: Readonly<Record<string, number>> = {
  flax: 2,
  beans: 10,
  pear: 3,
  hummus: 5,
  berries: 21,
  kiwi: 19,
  chia: 18,
  rye: 23,
  cabbage: 20,
  lentils: 7,
};

export const kindByGroup = {
  grains: 0,
  legumes: 10,
  vegetables: 13,
  fruit: 15,
  'nuts-seeds': 2,
  'not-plant': -1,
} as const satisfies Record<FoodGroup, number>;

const brown = fixedColors.plantBrown;
const red = fixedColors.plantRed;
const green = fixedColors.plantGreen;
const orange = fixedColors.plantOrange;
const yellow = fixedColors.plantYellow;
const purple = fixedColors.plantPurple;

export const plantColourByKind: readonly string[] = [
  brown,
  red,
  brown,
  green,
  brown,
  brown,
  orange,
  orange,
  green,
  brown,
  red,
  green,
  yellow,
  green,
  green,
  yellow,
  brown,
  red,
  brown,
  green,
  purple,
  purple,
  purple,
  brown,
  red,
];
