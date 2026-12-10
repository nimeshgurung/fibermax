import { hsl } from '@fibermax/design-system/tokens';
import { videoFormat } from '../../shared/format';
import { easeIn, span } from '../../shared/film';
import { plates } from './banquet.utils';

const crumb = hsl(38, 56, 72);

export function Crumbs({ frame, from }: { frame: number; from: number }) {
  const { width, height } = videoFormat;
  return (
    <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
      {plates()
        .slice(0, 6)
        .flatMap((plate, i) =>
          [-14, 6, 18].map((dx, k) => {
            const t = span(frame, from + i * 4 + k * 2, from + i * 4 + k * 2 + 20, easeIn);
            return (
              <circle
                key={`${plate.x}-${plate.y}-${dx}`}
                cx={plate.x + dx * plate.scale}
                cy={-40 + (plate.y + 40) * t - 6}
                r={6 * plate.scale + 2}
                fill={crumb}
              />
            );
          }),
        )}
    </svg>
  );
}
