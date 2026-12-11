import { backOut, cubicOut, sinePulse } from '@fibermax/design-system';
import { band, lerp } from './tween.utils';

export const chipMove = {
  rest: 0,
  rise: 1,
  lift: 2,
  move: 3,
  pulse: 4,
  fade: 5,
  hidden: 6,
  eat: 7,
} as const;

export type ChipPath = {
  move: number;
  x0: number;
  y0: number;
  k0: number;
  r0: number;
  w0: number;
  h0: number;
  x1: number;
  y1: number;
  k1: number;
  r1: number;
  w1: number;
};

type ChipFrame = {
  x: number;
  y: number;
  k: number;
  rot: number;
  w: number;
  h: number;
  word: number;
  label: number;
  opacity: number;
};

const chipHeight = 36;

const RISE = { lift: 9, grow: 0.07, tilt: -2 } as const;
const ARC = 54;
const PULSE = 0.2;
const EAT = { bead: 24, rise: 90, swerve: 30, shrinkBy: 0.45, gulpFrom: 0.85, gulp: 0.5 } as const;

export const hiddenChip: ChipPath = {
  move: chipMove.hidden,
  x0: 0,
  y0: 0,
  k0: 1,
  r0: 0,
  w0: 0,
  h0: chipHeight,
  x1: 0,
  y1: 0,
  k1: 1,
  r1: 0,
  w1: 0,
};

function settled(p: ChipPath, opacity: number): ChipFrame {
  'worklet';
  return {
    x: p.x1,
    y: p.y1,
    k: p.k1,
    rot: p.r1,
    w: p.w1,
    h: chipHeight,
    word: 0,
    label: 1,
    opacity,
  };
}

function rise(p: ChipPath, t: number): ChipFrame {
  'worklet';
  const u = cubicOut(t);
  return {
    x: p.x0,
    y: p.y0 - RISE.lift * u,
    k: p.k0 * (1 + RISE.grow * u),
    rot: RISE.tilt * u,
    w: p.w0,
    h: p.h0,
    word: 1,
    label: 0,
    opacity: 1,
  };
}

function lift(p: ChipPath, t: number): ChipFrame {
  'worklet';
  const u = backOut(t);
  const m = band(0, 0.7, t);
  return {
    x: lerp(p.x0, p.x1, u),
    y: lerp(p.y0 - RISE.lift, p.y1, u) - sinePulse(t) * ARC,
    k: lerp(p.k0 * (1 + RISE.grow), p.k1, band(0, 0.8, t)),
    rot: lerp(RISE.tilt, p.r1, u),
    w: lerp(p.w0, p.w1, m),
    h: lerp(p.h0, chipHeight, m),
    word: 1 - band(0.08, 0.4, t),
    label: band(0.25, 0.55, t),
    opacity: 1,
  };
}

function travel(p: ChipPath, t: number): ChipFrame {
  'worklet';
  const u = backOut(t);
  return {
    ...settled(p, 1),
    x: lerp(p.x0, p.x1, u),
    y: lerp(p.y0, p.y1, u),
    k: lerp(p.k0, p.k1, u),
    rot: lerp(p.r0, p.r1, u),
  };
}

function eat(p: ChipPath, t: number): ChipFrame {
  'worklet';
  const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
  const u = 1 - e;
  const cx = (p.x0 + p.x1) / 2 + (p.x0 < p.x1 ? -EAT.swerve : EAT.swerve);
  const cy = Math.min(p.y0, p.y1) - EAT.rise;
  const small = band(0, EAT.shrinkBy, e);
  return {
    x: u * u * p.x0 + 2 * u * e * cx + e * e * p.x1,
    y: u * u * p.y0 + 2 * u * e * cy + e * e * p.y1,
    k: lerp(p.k0, 1, small) * (1 - band(EAT.gulpFrom, 1, e) * EAT.gulp),
    rot: lerp(p.r0, 0, small),
    w: lerp(p.w1, EAT.bead, small),
    h: lerp(chipHeight, EAT.bead, small),
    word: 0,
    label: 1 - Math.min(1, small * 1.8),
    opacity: t >= 1 ? 0 : 1,
  };
}

export function chipFrame(p: ChipPath, t: number): ChipFrame {
  'worklet';
  if (p.move === chipMove.eat) return eat(p, t);
  if (p.move === chipMove.rise) return rise(p, t);
  if (p.move === chipMove.lift) return lift(p, t);
  if (p.move === chipMove.move) return travel(p, t);
  if (p.move === chipMove.pulse) return { ...settled(p, 1), k: p.k1 * (1 + PULSE * sinePulse(t)) };
  if (p.move === chipMove.fade) return settled(p, 1 - t);
  return settled(p, p.move === chipMove.hidden ? 0 : 1);
}
