import type { PaletteName } from '@fibermax/design-system/tokens';
import { FoodChip, type FoodGlyphName } from '../food';
import { easeIn, span } from './timing.utils';

export type Drop = {
  food: FoodGlyphName;
  family: number;
  at: number;
  x: number;
  land: number;
  from?: number;
  gone?: number;
};

type FoodRainProps = { drops: readonly Drop[]; frame: number; palette: PaletteName; size: number };

const FALL = 22;

function place(drop: Drop, frame: number) {
  const fall = span(frame, drop.at, drop.at + FALL, easeIn);
  const since = frame - drop.at - FALL;
  const bounce = since > 0 ? Math.abs(Math.sin(since / 4)) * 26 * Math.exp(-since / 7) : 0;
  const shrink = drop.gone === undefined ? 1 : 1 - span(frame, drop.gone, drop.gone + 8);
  return {
    y: (drop.from ?? -200) + (drop.land - (drop.from ?? -200)) * fall - bounce,
    turn: (1 - fall) * 160 + (drop.x % 30) - 15,
    shrink,
  };
}

export function FoodRain({ drops, frame, palette, size }: FoodRainProps) {
  return (
    <>
      {drops
        .filter((drop) => frame >= drop.at)
        .map((drop) => {
          const { y, turn, shrink } = place(drop, frame);
          if (shrink <= 0) return null;
          return (
            <div
              key={`${drop.food}-${drop.at}-${drop.x}`}
              style={{
                position: 'absolute',
                left: drop.x - size / 2,
                top: y - size / 2,
                transform: `rotate(${turn}deg) scale(${shrink})`,
              }}
            >
              <FoodChip item={drop} palette={palette} size={size} />
            </div>
          );
        })}
    </>
  );
}
