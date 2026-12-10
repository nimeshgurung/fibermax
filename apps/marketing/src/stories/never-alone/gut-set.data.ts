import { beats } from './timeline.data';

export type Guest = {
  id: string;
  sprite: 1 | 2 | 3 | 4 | 5 | 6;
  x: number;
  y: number;
  unit: number;
  side: -1 | 1;
  lit: number;
  arrive?: number;
};

export const spriteBox = {
  grey: {
    1: [555, 535],
    2: [628, 415],
    3: [571, 856],
    4: [752, 563],
    5: [634, 532],
    6: [518, 494],
  },
  lit: { 1: [617, 640], 2: [699, 493], 3: [624, 942], 4: [863, 635], 5: [739, 606], 6: [550, 530] },
} as const;

export const tableHead = { x: 385, y: 1325 };

export const dishes = [
  { id: 'near-right', x: 686, y: 1062, scale: 1 },
  { id: 'near-left', x: 482, y: 920, scale: 0.78 },
  { id: 'second-right', x: 782, y: 960, scale: 0.8 },
  { id: 'second-left', x: 660, y: 823, scale: 0.6 },
  { id: 'third-right', x: 890, y: 846, scale: 0.62 },
  { id: 'third-left', x: 730, y: 771, scale: 0.5 },
  { id: 'fourth-right', x: 948, y: 770, scale: 0.5 },
  { id: 'fourth-left', x: 792, y: 737, scale: 0.42 },
] as const;

export const guests: readonly Guest[] = [
  {
    id: 'far-left-9',
    sprite: 6,
    x: 872,
    y: 672,
    unit: 66,
    side: 1,
    lit: 0,
    arrive: beats.join + 44,
  },
  {
    id: 'far-left-8',
    sprite: 2,
    x: 842,
    y: 688,
    unit: 80,
    side: 1,
    lit: 0,
    arrive: beats.join + 36,
  },
  {
    id: 'far-left-7',
    sprite: 5,
    x: 806,
    y: 710,
    unit: 100,
    side: 1,
    lit: 0,
    arrive: beats.join + 26,
  },
  { id: 'left-6', sprite: 1, x: 764, y: 742, unit: 132, side: 1, lit: 0, arrive: beats.join + 14 },
  { id: 'left-5', sprite: 2, x: 706, y: 778, unit: 176, side: 1, lit: beats.feast + 62 },
  { id: 'left-4', sprite: 6, x: 628, y: 822, unit: 226, side: 1, lit: beats.feast + 52 },
  { id: 'left-3', sprite: 3, x: 520, y: 886, unit: 280, side: 1, lit: beats.feast + 40 },
  { id: 'left-2', sprite: 1, x: 352, y: 984, unit: 372, side: 1, lit: beats.feast + 28 },
  { id: 'left-1', sprite: 5, x: 126, y: 1118, unit: 440, side: 1, lit: beats.feast + 46 },
  { id: 'right-2', sprite: 3, x: 1012, y: 1052, unit: 300, side: -1, lit: 0, arrive: beats.join },
  { id: 'right-1', sprite: 4, x: 866, y: 1232, unit: 400, side: -1, lit: beats.feast + 34 },
];
