import { interpolate } from 'remotion';
import { brandFont } from '../../shared/brand';
import type { StoryLayout } from './layout.utils';
import { lightInk } from './story-colors.utils';

type SnoozeProps = { amount: number; clock: number; layout: StoryLayout };

const period = 66;

export function Snooze({ amount, clock, layout }: SnoozeProps) {
  if (amount <= 0) return null;
  const originX = layout.centerX + layout.maxSize * 0.2;
  const originY = layout.groundY - layout.maxSize * 0.62;
  return (
    <>
      {[0, 1, 2].map((index) => {
        const phase = ((clock + index * (period / 3)) % period) / period;
        const drift = interpolate(phase, [0, 1], [0, 1]);
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: originX + drift * layout.maxSize * 0.32 + Math.sin(phase * 6) * 12,
              top: originY - drift * layout.maxSize * 0.5,
              fontFamily: brandFont,
              fontWeight: 900,
              fontSize: layout.unit * interpolate(phase, [0, 1], [40, 92]),
              color: lightInk,
              opacity: amount * interpolate(phase, [0, 0.15, 0.7, 1], [0, 1, 0.9, 0]),
              transform: `rotate(${-12 + phase * 20}deg)`,
            }}
          >
            z
          </div>
        );
      })}
    </>
  );
}
