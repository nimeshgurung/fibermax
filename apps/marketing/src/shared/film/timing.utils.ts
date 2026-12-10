import { Easing, interpolate } from 'remotion';
import { videoFormat } from '../format';

export const seconds = (value: number) => Math.round(value * videoFormat.fps);

const smooth = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

export const easeIn = (t: number) => t * t;

export function span(frame: number, from: number, to: number, easing = smooth): number {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function shown(frame: number, from: number, to: number, fade = 8): number {
  return Math.min(span(frame, from, from + fade), 1 - span(frame, to - fade, to));
}

export function pop(frame: number, from: number, length = 12): number {
  const t = span(frame, from, from + length, Easing.out(Easing.back(2.2)));
  return Math.max(0, t);
}
