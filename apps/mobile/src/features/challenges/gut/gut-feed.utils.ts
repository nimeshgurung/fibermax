import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import type { Dispatch, RefObject, SetStateAction } from 'react';
import { andList, eatenPlant } from '@/shared/plants';
import { foodGrams, gutMeals, gutNextMeal } from '../challenges.data';
import type { GutChip } from './FlyingChips.component';
import { gutTiming } from './gut.motion';
import type { Crowd } from './useCrowd.hook';

export type Point = { x: number; y: number };

export type FeedRun = {
  wait: (ms: number) => Promise<boolean>;
  setChips: Dispatch<SetStateAction<GutChip[]>>;
  setPose: (pose: MascotPose) => void;
  maxRef: RefObject<MascotHandle | null>;
  crowd: Crowd;
  mouth: Point;
};

const PER_GRAM = 2.3;
const MIN_BORN = 3;
const DEFAULT_GRAMS = 2;
const SCATTER = 60;
const CHIP_IDS = 10;
const YOURS_SIDE = [90, 300] as const;
const YOURS_LIFT = 18;
const BURST_KINDS = 25;
const BURST_STAGGER = 0.006;
const BURST_LIFT = 120;

export function mealChips(foods: readonly string[], meal: number): GutChip[] {
  return foods.map((name, index) => ({
    id: meal * CHIP_IDS + index,
    name,
    kind: eatenPlant(name).kind,
    flying: false,
  }));
}

function bornCount(name: string) {
  return Math.max(MIN_BORN, Math.round((foodGrams[name] ?? DEFAULT_GRAMS) * PER_GRAM));
}

async function eatChip(run: FeedRun, chip: GutChip, born: Point[]) {
  run.setPose('open');
  if (!(await run.wait(gutTiming.openMouth))) return false;
  run.setChips((now) =>
    now.map((item) => (item.id === chip.id ? { ...item, flying: true } : item)),
  );
  if (!(await run.wait(gutTiming.flight))) return false;
  run.setChips((now) => now.filter((item) => item.id !== chip.id));
  run.setPose('idle');
  run.maxRef.current?.hop();
  for (let q = 0; q < bornCount(chip.name); q += 1) {
    const fly = {
      x: run.mouth.x,
      y: run.mouth.y,
      vx: (Math.random() - 0.5) * SCATTER,
      vy: -Math.random() * SCATTER,
    };
    born.push(run.crowd.add(chip.kind, { mine: true, delay: q * 0.03, fly }));
  }
  return run.wait(gutTiming.afterBite);
}

export async function eatAll(run: FeedRun, chips: readonly GutChip[]): Promise<Point[] | null> {
  const born: Point[] = [];
  for (const chip of chips) {
    if (!(await eatChip(run, chip, born))) return null;
  }
  return born;
}

export function yoursSpot(born: readonly Point[], clampY: readonly [number, number]): Point | null {
  if (!born.length) return null;
  const x = born.reduce((sum, point) => sum + point.x, 0) / born.length;
  const y = Math.min(...born.map((point) => point.y)) - YOURS_LIFT;
  return {
    x: Math.min(YOURS_SIDE[1], Math.max(YOURS_SIDE[0], x)),
    y: Math.min(clampY[1], Math.max(clampY[0], y)),
  };
}

export function ctaFor(joined: boolean, meals: number, busy: boolean) {
  if (!joined) return { label: 'Join the Big Gut', done: false };
  if (meals >= gutMeals.length) return { label: 'Fed today', done: true };
  if (busy) return { label: 'Feeding…', done: true };
  return { label: `Feed it ${gutNextMeal[meals] ?? 'a snack'}`, done: false };
}

export function burstFlights(from: Point, count: number, still: boolean, random: () => number) {
  return Array.from({ length: count }, (_, index) => {
    const angle = random() * Math.PI * 2;
    const speed = 260 + random() * 500;
    return {
      kind: Math.floor(random() * BURST_KINDS),
      delay: still ? 0 : index * BURST_STAGGER,
      fly: {
        x: from.x,
        y: from.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - BURST_LIFT,
      },
    };
  });
}

export function nextGutFoods(busy: boolean, meal: number) {
  return busy ? null : (gutMeals[meal] ?? null);
}

export function myPill(chips: readonly GutChip[], foods: readonly string[]) {
  return { kind: chips[0]?.kind ?? 0, who: 'You', text: ` added ${andList(foods)}`, me: true };
}
