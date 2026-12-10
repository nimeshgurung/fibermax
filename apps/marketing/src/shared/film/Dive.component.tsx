import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';

type DiveProps = {
  progress: number;
  at: { x: number; y: number };
  outside: ReactNode;
  inside: ReactNode;
};

const REACH = 2300;
const rim = withAlpha(fixedColors.white, 0.85);

export function Dive({ progress, at, outside, inside }: DiveProps) {
  const radius = progress * progress * REACH;
  return (
    <AbsoluteFill>
      {progress < 1 ? (
        <AbsoluteFill
          style={{
            transform: `scale(${1 + progress * 1.6})`,
            transformOrigin: `${at.x}px ${at.y}px`,
          }}
        >
          {outside}
        </AbsoluteFill>
      ) : null}
      {progress > 0 ? (
        <AbsoluteFill style={{ clipPath: `circle(${radius}px at ${at.x}px ${at.y}px)` }}>
          <AbsoluteFill
            style={{
              transform: `scale(${1.25 - 0.25 * progress})`,
              transformOrigin: `${at.x}px ${at.y}px`,
            }}
          >
            {inside}
          </AbsoluteFill>
        </AbsoluteFill>
      ) : null}
      {progress > 0 && progress < 1 ? (
        <div
          style={{
            position: 'absolute',
            left: at.x - radius,
            top: at.y - radius,
            width: radius * 2,
            height: radius * 2,
            borderRadius: '50%',
            boxShadow: `0 0 0 14px ${rim}, 0 0 60px 20px ${withAlpha(fixedColors.white, 0.5)}`,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
}
