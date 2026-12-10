import { interpolate } from 'remotion';
import { Food } from './Food.component';
import type { StoryLayout } from './layout.utils';
import { easeIn, ramp } from './motion.utils';

type BerryHandfulProps = { berries: readonly number[]; gulp: number; layout: StoryLayout };

const spots = [
  { x: -0.36, depth: 0.05, kind: 'blueberry' },
  { x: -0.18, depth: 0.3, kind: 'raspberry' },
  { x: 0, depth: 0.05, kind: 'blueberry' },
  { x: 0.18, depth: 0.3, kind: 'raspberry' },
  { x: 0.36, depth: 0.05, kind: 'blueberry' },
] as const;

function dropHeight(t: number, size: number): number {
  if (t < 0.55) return (1 - (t / 0.55) ** 2) * size * 14;
  const bounce = (t - 0.55) / 0.45;
  return Math.abs(Math.sin(bounce * Math.PI * 2)) * size * 0.9 * (1 - bounce) ** 2;
}

export function BerryHandful({ berries, gulp, layout }: BerryHandfulProps) {
  const size = layout.maxSize * 0.15;
  const mouthX = layout.centerX;
  const mouthY = layout.groundY - layout.maxSize * 0.32 + size / 2;
  return (
    <>
      {spots.map((spot, order) => {
        const t = berries[order] ?? 0;
        const swallow = ramp(gulp, [order * 0.1, order * 0.1 + 0.5], [0, 1], easeIn);
        if (t <= 0 || swallow >= 1) return null;
        const restX = layout.centerX + spot.x * layout.maxSize;
        const restY = layout.groundY + size * spot.depth - dropHeight(t, size);
        const x = interpolate(swallow, [0, 1], [restX, mouthX]);
        const y =
          interpolate(swallow, [0, 1], [restY, mouthY]) - Math.sin(swallow * Math.PI) * size * 0.4;
        const squish = 1 - 0.18 * Number(Math.abs(t - 0.56) < 0.06);
        const shrink = 1 - swallow * 0.7;
        return (
          <Food
            key={spot.x}
            kind={spot.kind}
            size={size}
            style={{
              position: 'absolute',
              left: x - size / 2,
              top: y - size,
              transformOrigin: '50% 100%',
              transform: `scale(${(2 - squish) * shrink}, ${squish * shrink})`,
            }}
          />
        );
      })}
    </>
  );
}
