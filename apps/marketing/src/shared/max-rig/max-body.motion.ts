import type { Body, Pair, RigParams, Spring } from './max-rig.types';

export const STEP = 1 / 60;
const GRAVITY = 4090;
const ART_SCALE = 480 / 176;
const SQUASH_LIMIT = 0.022;

export const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));

export function smooth(a: number, b: number, x: number): number {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const bump = (a: number, b: number, x: number) =>
  x <= a || x >= b ? 0 : Math.sin((Math.PI * (x - a)) / (b - a));

export const within = (a: number, b: number, x: number) => (x > a && x < b ? 1 : 0);

export const wave = (hz: number, t: number, phase = 0) => Math.sin(2 * Math.PI * hz * t + phase);

export function blinks(t: number, times: readonly number[], length = 0.16): number {
  return times.reduce((v, start) => Math.max(v, bump(start, start + length, t)), 0);
}

const spring = (k: number, c: number): Spring => ({ x: 0, v: 0, t: 0, k, c });

function stepSpring(s: Spring): void {
  s.v += (-(s.x - s.t) * s.k - s.v * s.c) * STEP;
  s.x += s.v * STEP;
}

export function makeBody(): Body {
  return {
    lift: 0,
    lv: 0,
    air: false,
    sq: spring(320, 14),
    bend: spring(70, 9),
    ears: [spring(150, 6.5), spring(150, 6.5)],
    lx: spring(300, 30),
    ly: spring(300, 30),
    fired: new Set(),
  };
}

export function at(body: Body, t: number, time: number, act: () => void): void {
  if (t < time || body.fired.has(time)) return;
  body.fired.add(time);
  act();
}

export function jump(body: Body, speed: number): void {
  if (body.lift > 0) return;
  body.lv = speed * ART_SCALE;
  body.air = true;
  body.sq.v += 2.6;
  body.ears[0].v += 7;
  body.ears[1].v += 7;
}

export function kickEars(body: Body, amount: number): void {
  body.ears[0].v += amount;
  body.ears[1].v += amount;
}

function fly(body: Body): void {
  if (!body.air) return;
  body.lv -= GRAVITY * STEP;
  body.lift += body.lv * STEP;
  if (body.lift > 0) return;
  body.lift = 0;
  body.lv = 0;
  body.air = false;
  body.sq.v -= 4.4;
  kickEars(body, 9);
}

export function stepBody(body: Body, ears: Pair = [0, 0]): void {
  fly(body);
  const bendBefore = body.bend.v;
  stepSpring(body.sq);
  stepSpring(body.bend);
  body.ears.forEach((ear, i) => {
    ear.t = (ears[i] ?? 0) - (body.air ? 0.12 : 0);
    ear.v += (i === 0 ? 1 : -1) * (body.bend.v - bendBefore) * 1.6;
    stepSpring(ear);
  });
  stepSpring(body.lx);
  stepSpring(body.ly);
}

export function squash(amount: number, scale = 1): Pair {
  const s = SQUASH_LIMIT * Math.tanh(amount / SQUASH_LIMIT);
  return [scale * (1 - s * 0.7), scale * (1 + s)];
}

export function bodyParams(body: Body, t: number, breath = 0.012): Partial<RigParams> {
  const b = Math.sin((2 * Math.PI * t) / 3.4) * breath;
  return {
    lift: body.lift,
    sq: squash(body.sq.x + b),
    bend: body.bend.x,
    ear: [body.ears[0].x, body.ears[1].x],
    look: [body.lx.x, body.ly.x],
  };
}

export const both = (v: number): Pair => [v, v];
