import { hsl } from '@fibermax/design-system/tokens';

const crust = hsl(34, 52, 62);
const bread = hsl(42, 70, 88);
const filling = hsl(8, 60, 70);

export function Sandwich({ scale = 1 }: { scale?: number }) {
  return (
    <g transform={`scale(${scale})`}>
      <path d="M-48 18 L0 -46 L48 18 Z" fill={crust} />
      <path d="M-38 12 L0 -36 L38 12 Z" fill={bread} />
      <rect x={-44} y={12} width={88} height={10} rx={5} fill={filling} />
      <path d="M-48 24 L48 24 L44 34 L-44 34 Z" fill={crust} />
    </g>
  );
}
