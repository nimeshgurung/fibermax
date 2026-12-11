import { stickerColors, withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import { Img, staticFile } from 'remotion';
import { mascotFilter } from '../brand';
import type { NarratorSide } from './StickerCaption.component';
import { stickerPop } from './sticker-pop.utils';
import { useMaxPalette } from './max-palette.context';
import { span } from './timing.utils';

type NarratorMood = 'tired' | 'open' | 'idle' | 'joy';

export type MoodStep = readonly [from: number, mood: NarratorMood];

type NarratorMaxProps = {
  frame: number;
  window: readonly [number, number];
  side: NarratorSide;
  moods: readonly MoodStep[];
  hops?: readonly number[];
  arrives?: boolean;
  leaves?: boolean;
  palette?: PaletteName;
};

const SIZE = 290;
const TOP = 270;
const EDGE = 20;
const TILT = 6;
const FADE = 6;
const HOP_FRAMES = 12;
const HOP_HEIGHT = 26;
const NEVER = 1_000_000;

function hopAt(frame: number, hops: readonly number[]): number {
  return hops.reduce((lift, at) => {
    const t = (frame - at) / HOP_FRAMES;
    return t > 0 && t < 1 ? Math.max(lift, Math.sin(Math.PI * t)) : lift;
  }, 0);
}

export function NarratorMax({
  frame,
  window,
  side,
  moods,
  hops = [],
  arrives = false,
  leaves = false,
  palette,
}: NarratorMaxProps) {
  const filmPalette = useMaxPalette();
  const [from, to] = window;
  if (frame < from || frame >= to) return null;
  const hop = hopAt(frame, hops);
  const breath = Math.sin(frame / 9);
  const enter = arrives ? stickerPop(frame, from) : 1;
  const exit = leaves ? span(frame, to - 8, to) : 0;
  const mirror = side === 'left' ? -1 : 1;
  return (
    <div
      style={{
        position: 'absolute',
        top: TOP - HOP_HEIGHT * hop + 3 * breath,
        width: SIZE,
        height: SIZE,
        ...(side === 'left' ? { left: EDGE } : { right: EDGE }),
        opacity: Math.min(1, enter * 2) * (1 - exit),
        filter: `drop-shadow(0 12px 18px ${withAlpha(stickerColors.ink, 0.25)})`,
        transformOrigin: '50% 90%',
        transform: `scale(${mirror * (0.6 + 0.4 * enter) * (1 - 0.3 * exit)}, ${(0.6 + 0.4 * enter) * (1 - 0.3 * exit) * (1 + 0.012 * breath + 0.05 * hop)}) rotate(${TILT}deg)`,
      }}
    >
      {moods.map(([at, mood], order) => {
        const until = moods.at(order + 1)?.[0] ?? NEVER;
        if (frame < at || frame >= until + FADE) return null;
        const fadeIn = order === 0 ? 1 : span(frame, at, at + FADE);
        const fadeOut = 1 - span(frame, until + FADE * 0.4, until + FADE);
        return (
          <Img
            key={`${mood}@${at}`}
            src={staticFile(`films/narrator/${mood}.webp`)}
            style={{
              position: 'absolute',
              inset: 0,
              width: SIZE,
              height: SIZE,
              filter: mascotFilter(palette ?? filmPalette),
              opacity: Math.min(fadeIn, fadeOut),
            }}
          />
        );
      })}
    </div>
  );
}
