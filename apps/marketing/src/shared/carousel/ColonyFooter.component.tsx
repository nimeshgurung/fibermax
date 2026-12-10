import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { Mascot } from '../brand';
import { slideFormat } from '../format';
import { Colony } from '../microbes';

type ColonyFooterProps = {
  palette: PaletteName;
  mood: number;
  count: number;
  seed: string;
  pose: 'idle' | 'open' | 'joy' | 'tired';
  hero: boolean;
};

const CORNER_SIZE = 330;
const HERO_SIZE = 560;

export function ColonyFooter({ palette, mood, count, seed, pose, hero }: ColonyFooterProps) {
  const { width, height } = slideFormat;
  const box = hero
    ? { x: 70, y: 560, width: width - 140, height: height - 620 }
    : { x: 70, y: height - 290, width: width - CORNER_SIZE - 120, height: 230 };
  const keepClear = hero
    ? {
        x: (width - HERO_SIZE) / 2 + 40,
        y: height - HERO_SIZE - 20,
        width: HERO_SIZE - 80,
        height: HERO_SIZE,
      }
    : undefined;
  return (
    <AbsoluteFill>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <Colony
          count={hero ? count + 8 : count}
          mood={mood}
          palette={palette}
          box={box}
          keepClear={keepClear}
          seed={seed}
        />
      </svg>
      <div
        style={
          hero
            ? { position: 'absolute', left: (width - HERO_SIZE) / 2, bottom: 30 }
            : { position: 'absolute', right: 40, bottom: 18 }
        }
      >
        <Mascot pose={pose} size={hero ? HERO_SIZE : CORNER_SIZE} palette={palette} />
      </div>
    </AbsoluteFill>
  );
}
