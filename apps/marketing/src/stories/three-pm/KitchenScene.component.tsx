import { AbsoluteFill } from 'remotion';
import { span, Sticker } from '../../shared/film';
import {
  floorView,
  Glow,
  Poses,
  Room,
  steady,
  storybookColors,
  sway,
  viewBetween,
} from '../../shared/storybook';
import { priya, priyaSpots, sets } from './art.data';
import { beats, DAWN, meals } from './timeline.data';

const LENGTH = beats.feast - beats.evening;
const dawnAt = [DAWN[0] - beats.evening, DAWN[1] - beats.evening] as const;
const TAP = 30;
const SWAP = dawnAt[0] + 9;
const FROM = floorView(0.9);
const TO = floorView(0.93);
const SUN = { x: 165, y: 712 };
const PHONE = { x: 660, y: 900 };
const NOTE = { left: 670, top: 700 };

export function KitchenScene({ frame }: { frame: number }) {
  const dawn = span(frame, dawnAt[0], dawnAt[1]);
  const night = 1 - dawn;
  return (
    <>
      <Room
        view={viewBetween(FROM, TO, span(frame, 0, LENGTH, steady))}
        back={sets.kitchen}
        wall={storybookColors.butter}
      >
        <Glow x={SUN.x} y={SUN.y} size={900} color={storybookColors.sun} strength={0.4 * dawn} />
        <Poses
          poses={[
            { art: priya.phone, from: 0 },
            { art: priya.oats, from: SWAP, fade: 6 },
            { art: priya.bite, from: dawnAt[1] + 12 },
          ]}
          frame={frame}
          at={{ ...priyaSpots.kitchen, sy: 1 + 0.005 * sway(frame, 13) }}
        />
        <Glow
          x={PHONE.x}
          y={PHONE.y}
          size={560}
          color={storybookColors.page}
          strength={night * (0.5 + 0.06 * sway(frame, 5))}
        />
      </Room>
      <AbsoluteFill
        style={{
          background: storybookColors.dusk,
          opacity: 0.6 * night,
          mixBlendMode: 'multiply',
        }}
      />
      <div style={{ position: 'absolute', ...NOTE }}>
        <Sticker tone="mint" look="pill" turn={3} frame={frame} window={[TAP + 2, dawnAt[0] - 2]}>
          {meals.supper}
        </Sticker>
        <Sticker
          tone="pink"
          look="pill"
          turn={-3}
          frame={frame}
          window={[dawnAt[1] + 4, LENGTH - 2]}
        >
          {meals.breakfast}
        </Sticker>
      </div>
    </>
  );
}
