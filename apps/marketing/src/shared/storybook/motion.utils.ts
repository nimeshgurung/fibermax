import { interpolate } from 'remotion';

export const NEVER = 1_000_000;

export function bump(frame: number, from: number, length: number): number {
  const t = interpolate(frame, [from, from + length], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.sin(Math.PI * t);
}

export const sway = (frame: number, pace: number, phase = 0) => Math.sin((frame + phase) / pace);

export const steady = (t: number) => t;

export const settle = (t: number) => 1 - (1 - t) ** 2;
