import type { PaletteName } from '@fibermax/design-system/tokens';
import { brandColors, brandFont, Caption } from '../brand';
import { videoFormat } from '../format';
import { Colony } from '../microbes';
import { GutRoom } from './GutRoom.component';
import { MaxActor } from './MaxActor.component';
import { span } from './timing.utils';

type EndCardProps = { line: string; frame: number; palette: PaletteName };

const MAX_SIZE = 620;

export function EndCard({ line, frame, palette }: EndCardProps) {
  const color = brandColors(1, palette);
  const { width, height } = videoFormat;
  const enter = span(frame, 0, 14);
  return (
    <GutRoom mood={1} palette={palette} frame={frame}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        <Colony
          count={34}
          mood={span(frame, 4, 30)}
          palette={palette}
          box={{ x: 60, y: 700, width: width - 120, height: height - 760 }}
          keepClear={{
            x: (width - MAX_SIZE) / 2 + 60,
            y: height - MAX_SIZE - 180,
            width: MAX_SIZE - 120,
            height: MAX_SIZE,
          }}
          seed="end-card"
          size={4}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          top: 300,
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: enter,
          transform: `translateY(${(1 - enter) * 40}px)`,
        }}
      >
        <div
          style={{
            fontFamily: brandFont,
            fontWeight: 900,
            fontSize: 170,
            letterSpacing: -5,
            color: color.ink,
          }}
        >
          Fiber<span style={{ color: color.deep }}>Max</span>
        </div>
        <Caption text={line} size="line" palette={palette} style={{ marginTop: 18 }} />
      </div>
      <MaxActor
        move="cheer"
        frame={frame}
        at={{ x: width / 2, y: height - 190, size: MAX_SIZE }}
        palette={palette}
      />
    </GutRoom>
  );
}
