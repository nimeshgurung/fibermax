import { fixedColors } from '@fibermax/design-system/tokens';
import { interpolate } from 'remotion';
import { stickerFont } from '../../shared/film';

const sleepers = [
  { id: 'wiggle', x: 330, y: 850, offset: 0 },
  { id: 'noodle', x: 1010, y: 880, offset: 17 },
  { id: 'fuzz', x: 1080, y: 1150, offset: 31 },
] as const;

const PERIOD = 46;

export function Snores({ frame }: { frame: number }) {
  return (
    <>
      {sleepers.map((sleeper) => {
        const t = ((frame + sleeper.offset) % PERIOD) / PERIOD;
        return (
          <div
            key={sleeper.id}
            style={{
              position: 'absolute',
              left: sleeper.x + 26 * t,
              top: sleeper.y - 90 * t,
              fontFamily: stickerFont,
              fontWeight: 700,
              fontSize: 40 + 26 * t,
              color: fixedColors.white,
              opacity: 0.8 * interpolate(t, [0, 0.2, 0.7, 1], [0, 1, 1, 0]),
              transform: `rotate(${-14 + 10 * t}deg)`,
            }}
          >
            z
          </div>
        );
      })}
    </>
  );
}
