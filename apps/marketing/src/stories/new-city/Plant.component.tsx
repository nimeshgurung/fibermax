import { leafGreen, potClay } from './props.utils';

export function Plant({ x, y, grow }: { x: number; y: number; grow: number }) {
  if (grow <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${grow})`}>
      {[-34, -12, 12, 34].map((lean) => (
        <ellipse
          key={lean}
          cx={lean * 1.4}
          cy={-96 - Math.abs(lean) * -0.6}
          rx={22}
          ry={54}
          transform={`rotate(${lean} ${lean * 1.4} -60)`}
          fill={leafGreen}
        />
      ))}
      <path d="M-48 -60 L48 -60 L38 0 L-38 0 Z" fill={potClay} />
      <rect x={-54} y={-70} width={108} height={18} rx={8} fill={potClay} />
    </g>
  );
}
