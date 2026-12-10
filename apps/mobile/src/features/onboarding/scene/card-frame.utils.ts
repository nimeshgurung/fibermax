import { backOut, cubicOut, quadInOut, sinePulse } from '@fibermax/design-system';
import { band, lerp } from './tween.utils';

export const cardMove = {
  hidden: 0,
  deal: 1,
  shrink: 2,
  up: 3,
  fly: 4,
  fade: 5,
} as const;

export type CardPath = {
  move: number;
  x0: number;
  y0: number;
  w0: number;
  h0: number;
  rad0: number;
  rot0: number;
  x1: number;
  y1: number;
  w1: number;
  h1: number;
  rad1: number;
  dir: number;
  full0: number;
};

type CardFrame = {
  x: number;
  y: number;
  w: number;
  h: number;
  rad: number;
  rot: number;
  k: number;
  bg: number;
  full: number;
  mini: number;
  opacity: number;
};

const DEAL = { arc: 46, swing: 7 } as const;
const UP = { lift: 6, grow: 0.05 } as const;
const FLY = { reach: 120, bend: 0.42, swing: 9, dot: 18, dotRadius: 9 } as const;

export const hiddenCard: CardPath = {
  move: cardMove.hidden,
  x0: 0,
  y0: 0,
  w0: 0,
  h0: 0,
  rad0: 0,
  rot0: 0,
  x1: 0,
  y1: 0,
  w1: 0,
  h1: 0,
  rad1: 0,
  dir: 1,
  full0: 1,
};

function base(p: CardPath): CardFrame {
  'worklet';
  return {
    x: p.x1,
    y: p.y1,
    w: p.w1,
    h: p.h1,
    rad: p.rad1,
    rot: 0,
    k: 1,
    bg: 0,
    full: p.full0,
    mini: 1 - p.full0,
    opacity: p.move === cardMove.hidden ? 0 : 1,
  };
}

function deal(p: CardPath, t: number): CardFrame {
  'worklet';
  const u = backOut(t);
  const m = band(0, 0.75, t);
  return {
    ...base(p),
    x: lerp(p.x0, p.x1, u),
    y: lerp(p.y0, p.y1, u) - sinePulse(t) * DEAL.arc,
    w: lerp(p.w0, p.w1, m),
    h: lerp(p.h0, p.h1, m),
    rad: lerp(p.rad0, p.rad1, m),
    rot: lerp(p.rot0, 0, u) + sinePulse(t) * DEAL.swing * p.dir,
    bg: 1 - band(0.2, 0.6, t),
    full: band(0.4, 0.85, t),
    mini: 0,
  };
}

function shrink(p: CardPath, t: number): CardFrame {
  'worklet';
  const u = backOut(t);
  const m = band(0, 0.8, t);
  return {
    ...base(p),
    x: lerp(p.x0, p.x1, u),
    y: lerp(p.y0, p.y1, u),
    w: lerp(p.w0, p.w1, m),
    h: lerp(p.h0, p.h1, m),
    rad: lerp(p.rad0, p.rad1, m),
    full: 1 - band(0, 0.35, t),
    mini: band(0.3, 0.75, t),
  };
}

function up(p: CardPath, t: number): CardFrame {
  'worklet';
  const o = cubicOut(t);
  return { ...base(p), x: p.x0, y: p.y0 - UP.lift * o, k: 1 + UP.grow * o, full: 0, mini: 1 };
}

function fly(p: CardPath, t: number): CardFrame {
  'worklet';
  const q = quadInOut(t);
  const v = 1 - q;
  const cx = Math.max(p.x0, p.x1) + FLY.reach;
  const cy = lerp(p.y0, p.y1, FLY.bend);
  const m = band(0.3, 0.85, t);
  return {
    x: v * v * p.x0 + 2 * v * q * cx + q * q * p.x1,
    y: v * v * p.y0 + 2 * v * q * cy + q * q * p.y1,
    w: lerp(p.w0, FLY.dot, m),
    h: lerp(p.h0, FLY.dot, m),
    rad: lerp(p.rad0, FLY.dotRadius, m),
    rot: sinePulse(t) * FLY.swing,
    k: lerp(1 + UP.grow, 0.82, band(0, 0.5, t)) * (1 - 0.35 * band(0.85, 1, t)),
    bg: band(0.35, 0.65, t),
    full: 0,
    mini: 1 - band(0.3, 0.6, t),
    opacity: 1 - band(0.9, 1, t),
  };
}

export function cardFrame(p: CardPath, t: number): CardFrame {
  'worklet';
  if (p.move === cardMove.deal) return deal(p, t);
  if (p.move === cardMove.shrink) return shrink(p, t);
  if (p.move === cardMove.up) return up(p, t);
  if (p.move === cardMove.fly) return fly(p, t);
  if (p.move === cardMove.fade) return { ...base(p), opacity: 1 - t };
  return base(p);
}
