import type { Drop, Member } from '../../shared/film';
import { beats } from './timeline.data';

export type House = { x: number; base: number; width: number };

export const houses: readonly House[] = [
  { x: 150, base: 960, width: 210 },
  { x: 410, base: 960, width: 210 },
  { x: 670, base: 960, width: 210 },
  { x: 930, base: 960, width: 210 },
  { x: 200, base: 1400, width: 320 },
  { x: 540, base: 1400, width: 320 },
  { x: 880, base: 1400, width: 320 },
];

type Resident = { house: number; shape: number; family: number; arrive?: number };

const LAND = 22;

const residents: readonly Resident[] = [
  { house: 4, shape: 0, family: 0 },
  { house: 1, shape: 1, family: 1 },
  { house: 6, shape: 2, family: 2 },
  { house: 5, shape: 3, family: 3, arrive: beats.settle + LAND },
  { house: 2, shape: 4, family: 4, arrive: beats.settle + 10 + LAND },
  { house: 0, shape: 5, family: 5, arrive: beats.weeks[0] + LAND },
  { house: 3, shape: 6, family: 6, arrive: beats.weeks[1] + LAND },
];

const nobody: Resident = { house: 0, shape: 0, family: 0 };

const doorstep = (resident: Resident) => {
  const house = houses[resident.house] ?? { x: 0, base: 0, width: 0 };
  return { x: house.x + house.width * 0.3, y: house.base - house.width * 0.12 };
};

export function homeMembers(): Member[] {
  return residents.map((resident) => ({
    ...doorstep(resident),
    shape: resident.shape,
    family: resident.family,
    arrive: resident.arrive,
    size: (houses[resident.house]?.width ?? 300) / 42,
  }));
}

const walkers = [
  { x: 130, y: 1560, shape: 7, family: 7 },
  { x: 330, y: 1640, shape: 8, family: 0 },
  { x: 760, y: 1600, shape: 9, family: 3 },
  { x: 950, y: 1660, shape: 2, family: 5 },
  { x: 560, y: 1520, shape: 6, family: 1 },
];

export function streetMembers(): Member[] {
  const weekly = walkers.slice(0, 3).map((walker, i) => ({
    ...walker,
    size: 6.6,
    arrive: (beats.weeks[i + 2] ?? 0) + LAND,
  }));
  const party = walkers
    .slice(3)
    .map((walker, i) => ({ ...walker, size: 6.6, arrive: beats.party + i * 6 }));
  return [...weekly, ...party];
}

export function litAt(house: number): number | undefined {
  const resident = residents.find((r) => r.house === house);
  return resident === undefined ? undefined : (resident.arrive ?? 0);
}

const settleFoods = [
  { food: 'pumpkin', family: 3, resident: 3 },
  { food: 'leaf', family: 4, resident: 4 },
] as const;

const weekFoods = ['lentils', 'broccoli', 'walnut', 'kiwi', 'seeds'] as const;

export function streetDrops(): Drop[] {
  const settle = settleFoods.map(({ food, family, resident }, i) => {
    const at = beats.settle + i * 10;
    return { food, family, at, ...landing(doorstep(residents[resident] ?? nobody), at) };
  });
  const week = weekFoods.map((food, i) => {
    const target =
      i < 2 ? doorstep(residents[5 + i] ?? nobody) : (walkers[i - 2] ?? { x: 0, y: 0 });
    const at = beats.weeks[i] ?? 0;
    return { food, family: (5 + i) % 8, at, ...landing(target, at) };
  });
  return [...settle, ...week];
}

function landing(target: { x: number; y: number }, at: number) {
  return { x: target.x, land: target.y - 30, gone: at + LAND + 2 };
}
