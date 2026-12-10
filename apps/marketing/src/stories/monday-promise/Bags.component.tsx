import { hsl } from '@fibermax/design-system/tokens';
import type { SetColors } from '../../shared/film';

const kraft = hsl(30, 46, 62);
const kraftDeep = hsl(28, 40, 48);
const tin = hsl(200, 8, 74);
const label = hsl(12, 70, 58);
const leaf = hsl(120, 46, 52);

export function TakeawayBag({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path
        d="M-40 10 Q-40 -30 0 -30 Q40 -30 40 10"
        fill="none"
        stroke={kraftDeep}
        strokeWidth={10}
      />
      <path d="M-90 10 L90 10 L104 230 L-104 230 Z" fill={kraft} />
      <path d="M-90 10 L90 10 L92 40 L-92 40 Z" fill={kraftDeep} />
      <circle cx={0} cy={130} r={38} fill={label} />
    </g>
  );
}

export function BeanTin() {
  return (
    <g transform="rotate(-115)">
      <rect x={-42} y={-60} width={84} height={110} rx={10} fill={tin} />
      <rect x={-42} y={-30} width={84} height={50} fill={label} />
      <ellipse cx={0} cy={-60} rx={42} ry={10} fill={hsl(200, 6, 62)} />
    </g>
  );
}

export function LeafBowl({ c }: { c: SetColors }) {
  return (
    <g>
      <path d="M-30 -14 q8 -26 22 -6 q-10 8 -22 6Z" fill={leaf} />
      <path d="M4 -14 q14 -24 24 -2 q-12 6 -24 2Z" fill={leaf} />
      <path
        d="M-40 -10 Q-36 26 0 28 Q36 26 40 -10 Z"
        fill={c.plate}
        stroke={c.soft}
        strokeWidth={4}
      />
    </g>
  );
}
