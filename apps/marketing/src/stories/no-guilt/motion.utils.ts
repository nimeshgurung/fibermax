import { interpolate, spring } from 'remotion';

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export const easeOut = (t: number) => 1 - (1 - t) ** 3;

export const easeIn = (t: number) => t ** 3;

export const popOut = (t: number) => 1 + 3.2 * (t - 1) ** 3 + 2.2 * (t - 1) ** 2;

export function ramp(
  frame: number,
  range: readonly [number, number],
  values: readonly [number, number] = [0, 1],
  easing: (t: number) => number = easeInOut,
): number {
  return interpolate(frame, range, values, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function settle(frame: number, at: number, fps: number, damping = 11): number {
  return spring({ frame: frame - at, fps, config: { damping, mass: 0.9, stiffness: 120 } });
}

export function shown(frame: number, from: number, to: number): number {
  return Math.min(ramp(frame, [from, from + 14]), ramp(frame, [to - 12, to], [1, 0]));
}

type Hop = { lift: number; squash: number };

export function hop(frame: number, start: number, period: number, height: number): Hop {
  if (frame < start) return { lift: 0, squash: 0 };
  const arc = Math.abs(Math.sin(((frame - start) / period) * Math.PI));
  const grounded = 1 - Math.min(1, arc * 4);
  return { lift: arc * height, squash: grounded * 0.07 - (1 - grounded) * 0.025 };
}
