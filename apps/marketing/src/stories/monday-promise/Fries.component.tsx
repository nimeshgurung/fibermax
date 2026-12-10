import { fixedColors, hsl, withAlpha } from '@fibermax/design-system/tokens';
import { videoFormat } from '../../shared/format';
import { easeIn, span } from '../../shared/film';

export type Fry = { at: number; x: number; land: number; angle: number; until: number };

const gold = hsl(42, 92, 62);
const edge = hsl(30, 72, 42);
const shine = withAlpha(fixedColors.white, 0.55);
const grease = withAlpha(hsl(46, 90, 60), 0.35);

export function Fries({ fries, frame }: { fries: readonly Fry[]; frame: number }) {
  const { width, height } = videoFormat;
  return (
    <svg width={width} height={height} style={{ position: 'absolute', inset: 0 }}>
      {fries
        .filter((fry) => frame >= fry.at && frame < fry.until)
        .map((fry) => {
          const fall = span(frame, fry.at, fry.at + 20, easeIn);
          const y = -150 + (fry.land + 150) * fall;
          const turn = fry.angle * fall + (1 - fall) * 200;
          const landed = fall >= 1;
          return (
            <g key={`${fry.at}-${fry.x}`} transform={`translate(${fry.x} ${y}) rotate(${turn})`}>
              {landed ? <ellipse cx={0} cy={0} rx={30} ry={80} fill={grease} /> : null}
              <rect
                x={-17}
                y={-75}
                width={34}
                height={150}
                rx={12}
                fill={gold}
                stroke={edge}
                strokeWidth={6}
              />
              <rect x={-8} y={-62} width={8} height={90} rx={4} fill={shine} />
            </g>
          );
        })}
    </svg>
  );
}
