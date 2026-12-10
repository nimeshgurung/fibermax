import { hsl } from '@fibermax/design-system/tokens';
import type { SetColors } from '../../shared/film';

const soup = hsl(28, 70, 58);
const lentil = hsl(22, 64, 44);
const DOTS = [
  [-50, -4],
  [-22, 4],
  [6, -6],
  [34, 2],
  [58, -3],
  [-36, -10],
  [20, -12],
] as const;

export function Bowl({ c, scale }: { c: SetColors; scale: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <ellipse cx={0} cy={0} rx={110} ry={30} fill={soup} />
      {DOTS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={6} fill={lentil} />
      ))}
      <path d="M-114 0 Q-104 92 0 96 Q104 92 114 0 Q0 34 -114 0 Z" fill={c.cloth(2)} />
      <path
        d="M-40 -46 q12 -20 0 -40 M0 -50 q12 -20 0 -40 M40 -46 q12 -20 0 -40"
        fill="none"
        stroke={c.soft}
        strokeWidth={7}
        strokeLinecap="round"
      />
    </g>
  );
}

export function Pot({ c }: { c: SetColors }) {
  return (
    <g>
      <ellipse cx={0} cy={-150} rx={150} ry={36} fill={soup} />
      <path d="M-160 -150 L-150 0 Q0 22 150 0 L160 -150 Q0 -110 -160 -150 Z" fill={c.dark} />
      <rect x={-200} y={-140} width={50} height={22} rx={11} fill={c.dark} />
      <rect x={150} y={-140} width={50} height={22} rx={11} fill={c.dark} />
      <path
        d="M-60 -200 q16 -26 0 -52 M0 -206 q16 -26 0 -52 M60 -200 q16 -26 0 -52"
        fill="none"
        stroke={c.wallDeep}
        strokeWidth={9}
        strokeLinecap="round"
      />
    </g>
  );
}
