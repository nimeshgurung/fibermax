import type { CSSProperties } from 'react';
import { Easing, interpolate, spring } from 'remotion';

export type Point = { x: number; y: number };

const fps = 30;

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function ramp(
  frame: number,
  from: number,
  to: number,
  easing: (value: number) => number = Easing.bezier(0.33, 0, 0.2, 1),
): number {
  return interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function springAt(
  frame: number,
  start: number,
  config: { damping: number; stiffness: number; mass?: number },
): number {
  return spring({ frame: frame - start, fps, config: { mass: 1, ...config } });
}

export function window(frame: number, from: number, to: number, fade = 8): number {
  return ramp(frame, from, from + fade) * (1 - ramp(frame, to - fade, to));
}

export function quadPoint(start: Point, control: Point, end: Point, t: number): Point {
  const u = 1 - t;
  return {
    x: u * u * start.x + 2 * u * t * control.x + t * t * end.x,
    y: u * u * start.y + 2 * u * t * control.y + t * t * end.y,
  };
}

export function ringOut(elapsed: number, strength: number, decay = 8): number {
  if (elapsed < 0) return 0;
  return strength * Math.exp(-elapsed / decay) * Math.cos(elapsed * 0.5);
}

export function placedAt(x: number, y: number, transform = ''): CSSProperties {
  return {
    position: 'absolute',
    left: x,
    top: y,
    transform: `translate(-50%, -50%) ${transform}`,
  };
}
