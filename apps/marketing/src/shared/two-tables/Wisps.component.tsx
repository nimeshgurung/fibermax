import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { interpolate } from 'remotion';
import { sway } from '../storybook';

type WispsProps = { x: number; y: number; frame: number; strength: number; reach?: number };

const PERIOD = 52;
const puffs = [
  { id: 'first', offset: 0, lean: -34 },
  { id: 'second', offset: 17, lean: 26 },
  { id: 'third', offset: 34, lean: -8 },
] as const;

export function Wisps({ x, y, frame, strength, reach = 170 }: WispsProps) {
  if (strength <= 0) return null;
  return (
    <>
      {puffs.map((puff) => {
        const t = ((frame + puff.offset) % PERIOD) / PERIOD;
        const size = reach * (0.3 + 0.45 * t);
        return (
          <div
            key={puff.id}
            style={{
              position: 'absolute',
              left: x + puff.lean * t + 14 * sway(frame, 8, puff.offset) * t - size / 2,
              top: y - reach * t - size / 2,
              width: size,
              height: size * 1.25,
              borderRadius: '50%',
              background: `radial-gradient(closest-side, ${withAlpha(fixedColors.white, 0.75)} 0%, ${withAlpha(fixedColors.white, 0)} 100%)`,
              filter: 'blur(8px)',
              opacity: strength * interpolate(t, [0, 0.25, 0.7, 1], [0, 0.8, 0.5, 0]),
            }}
          />
        );
      })}
    </>
  );
}
