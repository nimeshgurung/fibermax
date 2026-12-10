import { lerp } from '@fibermax/design-system/tokens';
import { random } from 'remotion';
import type { Drop, Member } from '../../shared/film';
import type { Fry } from './Fries.component';
import { adds, beats, waves } from './timeline.data';

const COLS = [130, 300, 470, 640, 810, 960];
const ROWS = [500, 640, 780, 920, 1060, 1200];
const SIDE_ROWS = [1360, 1520, 1680];

const cells = [
  ...ROWS.flatMap((y) => COLS.map((x) => ({ x, y }))),
  ...SIDE_ROWS.flatMap((y) => [
    { x: 130, y },
    { x: 950, y },
  ]),
];

const order = [...cells].sort((a, b) => random(`mp-${a.x}-${a.y}`) - random(`mp-${b.x}-${b.y}`));

const BASE = 8;
const PER_WAVE = 4;

export function cast(): Member[] {
  return order.slice(0, BASE + waves.length * PER_WAVE).map((cell, i) => {
    const wave = i < BASE ? undefined : Math.floor((i - BASE) / PER_WAVE);
    const at = wave === undefined ? undefined : waves[wave];
    return {
      x: cell.x + (random(`jx${i}`) - 0.5) * 40,
      y: cell.y + (random(`jy${i}`) - 0.5) * 36,
      shape: (i * 7) % 10,
      family: (i * 3) % 8,
      size: 5 + random(`js${i}`) * 1.2,
      angle: (random(`ja${i}`) - 0.5) * 60,
      arrive: at === undefined ? undefined : at + ((i - BASE) % PER_WAVE) * 4,
    };
  });
}

export function mood(frame: number): number {
  const fed = waves.reduce((sum, at) => sum + Math.min(1, Math.max(0, (frame - at) / 20)), 0);
  return lerp(0.12, 1, fed / waves.length);
}

function waveSpots(wave: number) {
  return cast()
    .slice(BASE + wave * PER_WAVE, BASE + (wave + 1) * PER_WAVE)
    .slice(0, 2);
}

export function gutDrops(): Drop[] {
  const leaf: Drop = {
    food: 'leaf',
    family: 3,
    at: beats.leaf,
    x: 540,
    land: 1330,
    gone: beats.leaf + 40,
  };
  const montageLeaves = [0, 2].map((k): Drop => ({
    food: 'leaf',
    family: 3,
    at: beats.montage[0] + k * 22 - 12,
    x: montageX(k),
    land: 1440,
    gone: beats.montage[0] + k * 22 + 14,
  }));
  const fed = waves.flatMap((at, wave) =>
    waveSpots(wave).map((spot, i): Drop => {
      const add = adds[wave] ?? { food: 'bean', family: 6 };
      return {
        food: add.food,
        family: add.family,
        at: at - 14 + i * 4,
        x: spot.x,
        land: spot.y,
        gone: at + 10 + i * 4,
      };
    }),
  );
  return [leaf, ...montageLeaves, ...fed];
}

export function montageX(phase: number): number {
  return phase % 2 === 0 ? 300 : 780;
}

function friesAround(from: number, centre: number, until: number): Fry[] {
  return [-260, -150, -50, 60, 170, 280].map((dx, i) => ({
    at: from + i * 3,
    x: centre + dx,
    land: 1740 + (i % 3) * 50,
    angle: 70 + i * 23,
    until,
  }));
}

export function gutFries(): Fry[] {
  const montage = [1, 3].flatMap((k) =>
    friesAround(beats.montage[0] + k * 22 - 14, montageX(k), beats.montage[1]),
  );
  return [
    ...friesAround(beats.fries, 540, beats.montage[1]),
    ...montage,
    ...friesAround(720, 540, beats.end),
  ];
}
