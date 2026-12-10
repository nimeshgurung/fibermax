import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill } from 'remotion';
import { Crowd, MaxActor } from '../../shared/film';
import { videoFormat } from '../../shared/format';
import { room } from './bedtime-colors.utils';
import { crayon } from './CrayonFilters.component';
import { storyCrowd } from './storybook-crowd.data';

type StoryPageProps = { frame: number; palette: PaletteName; from: number };

const stars = [
  [120, 520],
  [940, 560],
  [130, 1560],
  [960, 1480],
  [880, 330],
] as const;

export function StoryPage({ frame, palette, from }: StoryPageProps) {
  const { width, height } = videoFormat;
  return (
    <AbsoluteFill style={{ background: room.paper }}>
      <svg width={width} height={height} style={{ position: 'absolute', inset: 0, filter: crayon }}>
        <ellipse
          cx={540}
          cy={1060}
          rx={440}
          ry={560}
          fill={room.crayonTint}
          stroke={room.crayon}
          strokeWidth={14}
        />
        {stars.map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            transform={`translate(${x} ${y}) rotate(${Math.sin(frame / 12 + x) * 12})`}
            d="M0 -34 l10 24 26 2 -20 16 7 26 -23 -15 -23 15 7 -26 -20 -16 26 -2z"
            fill={room.lamp}
            stroke={room.crayon}
            strokeWidth={5}
          />
        ))}
      </svg>
      <AbsoluteFill style={{ filter: crayon }}>
        <Crowd members={storyCrowd(from)} frame={frame} mood={1} palette={palette} cheer={0.35} />
      </AbsoluteFill>
      <AbsoluteFill style={{ filter: crayon }}>
        <MaxActor
          move="wave"
          frame={frame}
          at={{ x: width / 2, y: height - 120, size: 520 }}
          palette={palette}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
