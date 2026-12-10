import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { staticFile } from 'remotion';
import type { FallingItem } from '../../shared/film';
import { dishes } from './gut-set.data';
import { beats } from './timeline.data';

const file = (name: string) => staticFile(`films/never-alone/${name}.webp`);

const roll = (index: number, salt: number) => {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

const FELT_GRADE = `saturate(1.3) brightness(0.97) drop-shadow(0 2px 2px ${withAlpha(fixedColors.black, 0.3)})`;
const CHICKPEA_GRADE = 'sepia(0.45) saturate(1.8) brightness(0.86) hue-rotate(-2deg)';
const SEED_GRADE = 'saturate(0.8) brightness(0.72)';

const pick = <T>(list: readonly T[], index: number): T => list[index % list.length] as T;

const FELT = [
  'felt-chickpea-1',
  'felt-seed-pumpkin',
  'felt-chickpea-2',
  'felt-seed-sunflower',
  'felt-chickpea-3',
  'felt-seed-flax',
] as const;

const CRUMBS = [
  { dish: 0, dx: -20, late: 0 },
  { dish: 1, dx: 14, late: 5 },
  { dish: 2, dx: -8, late: 10 },
  { dish: 0, dx: 34, late: 16 },
] as const;

export const crumbs: readonly FallingItem[] = CRUMBS.map((crumb, i) => {
  const dish = pick(dishes, crumb.dish);
  return {
    id: `crumb-${crumb.dish}-${crumb.dx}`,
    src: file(`felt-crumb-${(i % 3) + 1}`),
    size: 44 * dish.scale,
    grade: FELT_GRADE,
    fall: {
      at: beats.crumbs + crumb.late,
      x: dish.x + crumb.dx * dish.scale,
      from: dish.y - 1100,
      land: dish.y + 6 * dish.scale,
      time: 16,
      hop: 46 * dish.scale,
      drift: crumb.dx * 0.5,
      spin: 260,
    },
  };
});

export const feast: readonly FallingItem[] = Array.from({ length: 56 }, (_, i) => {
  const dish = pick(dishes, i * 3);
  const name = pick(FELT, i);
  const size = (name.includes('seed') ? 50 : 46) * dish.scale * (0.86 + 0.3 * roll(i, 1));
  const land = dish.y + (roll(i, 2) - 0.4) * 30 * dish.scale - Math.floor(i / 8) * 3 * dish.scale;
  return {
    id: `feast-${i}`,
    src: file(name),
    size,
    grade: FELT_GRADE,
    fall: {
      at: beats.feast - 12 + Math.round(i * 2.5 + roll(i, 3) * 4),
      x: dish.x + (roll(i, 4) - 0.5) * 120 * dish.scale,
      from: land - 980,
      land,
      time: 20,
      hop: 36 * dish.scale,
      drift: (roll(i, 5) - 0.5) * 44 * dish.scale,
      spin: 160 + roll(i, 6) * 260,
    },
  };
}).sort((a, b) => a.fall.land - b.fall.land);

const POUR = ['real-chickpea-1', 'real-chickpea-2', 'real-chickpea-3', 'real-chickpea-4'] as const;
const SPRINKLE = ['real-seed-pumpkin-1', 'real-seed-pumpkin-2'] as const;

const poured: readonly FallingItem[] = Array.from({ length: 30 }, (_, i) => {
  const stray = i % 4 === 3;
  const x = stray ? 400 + roll(i, 1) * 260 : 425 + roll(i, 1) * 120;
  const land = stray ? 1470 + roll(i, 2) * 90 : 1330 + roll(i, 2) * 64;
  return {
    id: `pour-${i}`,
    src: file(pick(POUR, i)),
    size: 32 + roll(i, 3) * 8,
    grade: CHICKPEA_GRADE,
    fall: {
      at: beats.tip + 3 + Math.round(i * 1.5 + roll(i, 4) * 2),
      x,
      from: 1250,
      land,
      time: stray ? 12 : 8,
      hop: stray ? 34 : 12,
      drift: x - 368,
      spin: 200 + roll(i, 5) * 200,
    },
  };
});

const PASSING = [
  { name: 'real-chickpea-2', x: 250, size: 190, late: 0 },
  { name: 'real-seed-pumpkin-1', x: 800, size: 150, late: 4 },
  { name: 'real-chickpea-4', x: 620, size: 230, late: 8 },
  { name: 'real-chickpea-1', x: 160, size: 170, late: 13 },
  { name: 'real-chickpea-3', x: 900, size: 210, late: 16 },
] as const;

const passing: readonly FallingItem[] = PASSING.map((piece) => ({
  id: `passing-${piece.name}`,
  src: file(piece.name),
  size: piece.size,
  grade: piece.name.includes('seed') ? SEED_GRADE : CHICKPEA_GRADE,
  fall: {
    at: beats.feast - 26 + piece.late,
    x: piece.x,
    from: 420,
    land: 2500,
    time: 15,
    hop: 0,
    spin: 150,
  },
}));

const ARRIVING = [
  { name: 'felt-chickpea-2', x: 300, size: 170, late: -7 },
  { name: 'felt-seed-pumpkin', x: 820, size: 150, late: -3 },
  { name: 'felt-chickpea-1', x: 600, size: 200, late: 1 },
] as const;

export const arriving: readonly FallingItem[] = ARRIVING.map((piece) => ({
  id: `arriving-${piece.name}`,
  src: file(piece.name),
  size: piece.size,
  grade: FELT_GRADE,
  fall: {
    at: beats.feast + piece.late,
    x: piece.x,
    from: -300,
    land: 2400,
    time: 15,
    hop: 0,
    spin: 150,
  },
}));

const sprinkled: readonly FallingItem[] = Array.from({ length: 16 }, (_, i) => {
  const x = 470 + roll(i, 7) * 90;
  return {
    id: `sprinkle-${i}`,
    src: file(pick(SPRINKLE, i)),
    size: 19 + roll(i, 8) * 5,
    grade: SEED_GRADE,
    fall: {
      at: beats.tip + 8 + i * 2 + Math.round(roll(i, 9) * 2),
      x,
      from: 1262,
      land: 1300 + roll(i, 10) * 50,
      time: 6,
      hop: 6,
      drift: x - 598,
      spin: 300,
    },
  };
});

export const tipped: readonly FallingItem[] = [...poured, ...sprinkled, ...passing];
