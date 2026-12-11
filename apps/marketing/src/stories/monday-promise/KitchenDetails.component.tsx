import { fixedColors, stickerColors, withAlpha } from '@fibermax/design-system/tokens';
import { interpolate } from 'remotion';
import { easeIn, span, stickerFont } from '../../shared/film';
import { Overlay, sway } from '../../shared/storybook';

const SPOON = { x: 354, y: 1368 };
const TOAST_DEPTH = 44;
const DRIP_FALL = 6;
const drips = [
  { id: 'first', at: 8, dx: -4 },
  { id: 'second', at: 15, dx: 3 },
  { id: 'third', at: 22, dx: -1 },
] as const;

export function BeanDrips({ frame }: { frame: number }) {
  return (
    <>
      {drips.map((drip) => {
        if (frame < drip.at || frame > drip.at + DRIP_FALL + 3) return null;
        const fall = span(frame, drip.at, drip.at + DRIP_FALL, easeIn);
        return (
          <div
            key={drip.id}
            style={{
              position: 'absolute',
              left: SPOON.x + drip.dx * fall - 7,
              top: SPOON.y + TOAST_DEPTH * fall - 5,
              width: 14,
              height: 11,
              borderRadius: '50%',
              opacity: 1 - span(frame, drip.at + DRIP_FALL, drip.at + DRIP_FALL + 3),
              background: `radial-gradient(circle at 35% 30%, ${withAlpha(fixedColors.white, 0.7)} 0%, ${fixedColors.plantOrange} 45%)`,
            }}
          />
        );
      })}
    </>
  );
}

const HUM = { x: 905, y: 960, rise: 150 };
const LIFE = 42;
const tunes = [
  { id: 'first', offset: 0, glyph: '♪' },
  { id: 'second', offset: 24, glyph: '♫' },
  { id: 'third', offset: 48, glyph: '♪' },
  { id: 'fourth', offset: 72, glyph: '♫' },
] as const;

export function HumNotes({ frame, from }: { frame: number; from: number }) {
  return (
    <Overlay>
      {tunes.map((tune) => {
        const t = (frame - from - tune.offset) / LIFE;
        if (t < 0 || t > 1) return null;
        return (
          <div
            key={tune.id}
            style={{
              position: 'absolute',
              left: HUM.x + 40 * t + 10 * sway(frame, 6, tune.offset),
              top: HUM.y - HUM.rise * t,
              fontFamily: stickerFont,
              fontWeight: 700,
              fontSize: 54,
              color: fixedColors.white,
              textShadow: `0 3px 8px ${withAlpha(stickerColors.ink, 0.35)}`,
              opacity: interpolate(t, [0, 0.2, 0.7, 1], [0, 1, 1, 0]),
              transform: `rotate(${-12 + 18 * t}deg)`,
            }}
          >
            {tune.glyph}
          </div>
        );
      })}
    </Overlay>
  );
}
