import { withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { AbsoluteFill, random } from 'remotion';
import { brandColors } from '../brand';
import { videoFormat } from '../format';

type GutRoomProps = { mood: number; palette: PaletteName; frame: number; children?: ReactNode };

const FOLDS = 7;
const MOTES = 26;

export function GutRoom({ mood, palette, frame, children }: GutRoomProps) {
  const color = brandColors(0.25 + mood * 0.75, palette);
  const { width, height } = videoFormat;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 80% at 50% 45%, ${color.page} 0%, ${color.sky} 55%, ${color.pageDeep} 100%)`,
      }}
    >
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
        {Array.from({ length: FOLDS }, (_, i) => (
          <ellipse
            key={`top${i}`}
            cx={(i + 0.5) * (width / FOLDS)}
            cy={-40 + Math.sin(frame / 40 + i) * 8}
            rx={width / FOLDS / 1.4}
            ry={150}
            fill={withAlpha(color.tint, 0.55)}
          />
        ))}
        {Array.from({ length: FOLDS }, (_, i) => (
          <ellipse
            key={`bottom${i}`}
            cx={(i + 0.2) * (width / FOLDS)}
            cy={height + 30 + Math.sin(frame / 36 + i * 2) * 8}
            rx={width / FOLDS / 1.3}
            ry={170}
            fill={withAlpha(color.soft, 0.6)}
          />
        ))}
        {Array.from({ length: MOTES }, (_, i) => (
          <circle
            key={`mote${i}`}
            cx={random(`mx${i}`) * width}
            cy={
              (random(`my${i}`) * height - frame * (0.4 + random(`ms${i}`) * 0.6) + height) % height
            }
            r={3 + random(`mr${i}`) * 6}
            fill={withAlpha(color.brand, 0.08 + mood * 0.14)}
          />
        ))}
      </svg>
      {children}
    </AbsoluteFill>
  );
}
