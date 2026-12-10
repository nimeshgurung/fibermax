import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { videoFormat } from '../format';

type GrainProps = { frame: number; amount?: number; vignette?: number };

const GREY = '0.34 0.33 0.33 0 0 0.34 0.33 0.33 0 0 0.34 0.33 0.33 0 0 0 0 0 0 1';
const CELL = 1.6;

export function Grain({ frame, amount = 0.2, vignette = 0.26 }: GrainProps) {
  const { width, height } = videoFormat;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 78% 62% at 50% 46%, ${withAlpha(fixedColors.black, 0)} 55%, ${withAlpha(fixedColors.black, vignette)} 100%)`,
        }}
      />
      <AbsoluteFill style={{ mixBlendMode: 'overlay', opacity: amount }}>
        <svg width={width} height={height} viewBox={`0 0 ${width / CELL} ${height / CELL}`}>
          <filter id="film-grain" x="0" y="0" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={0.82}
              numOctaves={2}
              seed={(frame * 7) % 991}
            />
            <feColorMatrix type="matrix" values={GREY} />
          </filter>
          <rect width="100%" height="100%" filter="url(#film-grain)" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
