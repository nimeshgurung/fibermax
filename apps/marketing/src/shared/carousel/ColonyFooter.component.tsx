import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { Mascot } from '../brand';
import type { SlideFrame } from '../format';
import { Colony } from '../microbes';

type ColonyFooterProps = {
  frame: SlideFrame;
  palette: PaletteName;
  mood: number;
  look: { count: number; seed: string; pose: 'idle' | 'open' | 'joy' | 'tired'; hero: boolean };
};

function colonyBox(frame: SlideFrame, hero: boolean) {
  const top = hero ? frame.top + frame.heroHeader : frame.contentBottom;
  return { x: 60, y: top, width: frame.width - 120, height: frame.height - top - 40 };
}

export function ColonyFooter({ frame, palette, mood, look }: ColonyFooterProps) {
  const size = look.hero ? frame.heroSize : frame.maxSize;
  const left = (frame.width - size) / 2;
  const top = frame.height - frame.maxBottom - size;
  return (
    <AbsoluteFill>
      <svg width={frame.width} height={frame.height} style={{ position: 'absolute', inset: 0 }}>
        <Colony
          count={look.hero ? look.count + 8 : look.count}
          mood={mood}
          palette={palette}
          box={colonyBox(frame, look.hero)}
          keepClear={{ x: left + 30, y: top, width: size - 60, height: size }}
          seed={look.seed}
        />
      </svg>
      <div style={{ position: 'absolute', left, top }}>
        <Mascot pose={look.pose} size={size} palette={palette} />
      </div>
    </AbsoluteFill>
  );
}
