import { interpolate } from 'remotion';
import type { ErrandLayout } from './errand.constants';
import { finds } from './errand.constants';
import { pickupPoint } from './food-path.utils';
import { clamp, ease } from './max-motion.utils';

const weights = [0.12, 0.2, 0.3, 0.38] as const;
const waveFrames = 42;

export type ColourWave = {
  before: number;
  after: number;
  radius: number;
  settled: boolean;
  x: number;
  y: number;
};

function colourAfter(count: number): number {
  return weights.slice(0, count).reduce<number>((sum, weight) => sum + weight, 0);
}

export function colourWave(frame: number, layout: ErrandLayout): ColourWave {
  const index = finds.filter((find) => frame >= find.at).length - 1;
  const find = finds[index];
  if (!find) return { before: 0, after: 0, radius: 0, settled: true, x: 0, y: 0 };
  const reach = Math.hypot(layout.width, layout.height) * 1.1;
  const start = pickupPoint(find, layout);
  return {
    before: colourAfter(index),
    after: colourAfter(index + 1),
    radius: interpolate(frame, [find.at, find.at + waveFrames], [0, reach], {
      ...clamp,
      easing: ease,
    }),
    settled: frame >= find.at + waveFrames,
    x: start.x,
    y: start.y,
  };
}
