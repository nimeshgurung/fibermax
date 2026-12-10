import { fixedColors, withAlpha, type PaletteName } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { brandColors, brandFont } from '../../shared/brand';
import { videoFormat } from '../../shared/format';

type SplitWeeksProps = { top: ReactNode; bottom: ReactNode; week: number; palette: PaletteName };

const HALF = videoFormat.height / 2;

function Pane({ children, at, look }: { children: ReactNode; at: number; look: number }) {
  return (
    <div
      style={{ position: 'absolute', left: 0, right: 0, top: at, height: HALF, overflow: 'hidden' }}
    >
      <AbsoluteFill style={{ transform: `translateY(${-look}px)`, height: videoFormat.height }}>
        {children}
      </AbsoluteFill>
    </div>
  );
}

export function SplitWeeks({ top, bottom, week, palette }: SplitWeeksProps) {
  const color = brandColors(1, palette);
  return (
    <AbsoluteFill>
      <Pane at={0} look={600}>
        {top}
      </Pane>
      <Pane at={HALF} look={700}>
        {bottom}
      </Pane>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: HALF - 7,
          height: 14,
          background: fixedColors.white,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: HALF - 46,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '14px 40px',
          borderRadius: 40,
          background: fixedColors.white,
          boxShadow: `0 10px 30px ${withAlpha(fixedColors.black, 0.12)}`,
          fontFamily: brandFont,
          fontWeight: 900,
          fontSize: 52,
          color: color.deep,
        }}
      >
        Week {week}
      </div>
    </AbsoluteFill>
  );
}
