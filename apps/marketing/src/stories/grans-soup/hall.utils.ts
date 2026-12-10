import { lerp } from '@fibermax/design-system/tokens';
import { span, type Drop, type Member } from '../../shared/film';

export const door = { x: 540, y: 1020 };

const REGULARS: Member[] = [
  { x: 150, y: 1560, shape: 0, family: 0, size: 6.4 },
  { x: 930, y: 1540, shape: 3, family: 4, size: 6.4 },
  { x: 300, y: 1200, shape: 6, family: 2, size: 5.6 },
  { x: 790, y: 1190, shape: 8, family: 6, size: 5.6 },
];

const SPOTS = [
  [130, 1240],
  [950, 1230],
  [120, 1780],
  [960, 1770],
  [200, 1400],
  [880, 1390],
  [420, 1150],
  [660, 1150],
  [240, 1660],
  [850, 1680],
  [90, 1080],
  [990, 1070],
  [360, 1290],
  [720, 1290],
] as const;

export function guests(frame: number, from: number): Member[] {
  const arrivals = SPOTS.map(([x, y], i) => {
    const at = from + i * 6;
    const walk = span(frame, at, at + 26);
    return {
      x: lerp(door.x, x, walk),
      y: lerp(door.y + 60, y, walk),
      shape: (i * 3 + 1) % 10,
      family: (i + 1) % 8,
      size: 5.6,
      arrive: at,
    };
  });
  return [...REGULARS, ...arrivals];
}

const FOODS = [
  'lentils',
  'onion',
  'carrot',
  'tomato',
  'lentils',
  'carrot',
  'tomato',
  'onion',
] as const;

export function soupDrops(from: number): Drop[] {
  return FOODS.map((food, i) => ({
    food,
    family: (i * 3) % 8,
    at: from + i * 4,
    x: 140 + i * 115,
    land: 1820 + (i % 2) * 20,
    gone: from + 70 + i * 3,
  }));
}
