import type { ErrandLayout } from './errand.constants';
import { tone } from './errand-tone.utils';

export function berryHeight(layout: ErrandLayout): number {
  return layout.groundY - layout.maxSize * (layout.height > 1600 ? 1.56 : 1.5);
}

const leaves = [
  [0.25, -30],
  [0.45, 40],
  [0.62, -50],
  [0.8, 30],
] as const;

function curvePoint(t: number, points: readonly (readonly [number, number])[]): [number, number] {
  const [a = [0, 0], b = [0, 0], c = [0, 0], d = [0, 0]] = points;
  const u = 1 - t;
  const mixAxis = (axis: 0 | 1) =>
    u * u * u * a[axis] + 3 * u * u * t * b[axis] + 3 * u * t * t * c[axis] + t * t * t * d[axis];
  return [mixAxis(0), mixAxis(1)];
}

export function Bramble({
  layout,
  x,
  sway,
  progress,
}: {
  layout: ErrandLayout;
  x: number;
  sway: number;
  progress: number;
}) {
  if (x < -700 || x > layout.width + 200) return null;
  const g = layout.groundY;
  const top = berryHeight(layout) - 110;
  const points = [
    [x + 300, g + 10],
    [x + 340, g - 420],
    [x + 210, top - 40],
    [x + sway, top],
  ] as const;
  const [[ax, ay], [bx, by], [cx, cy], [dx, dy]] = points;
  return (
    <svg width={layout.width} height={layout.height} style={{ position: 'absolute', inset: 0 }}>
      <path
        d={`M ${ax} ${ay} C ${bx} ${by} ${cx} ${cy} ${dx} ${dy} L ${dx} ${dy + 50}`}
        stroke={tone('green', 34, progress)}
        strokeWidth={22}
        fill="none"
        strokeLinecap="round"
      />
      {leaves.map(([t, angle]) => {
        const [lx, ly] = curvePoint(t, points);
        return (
          <ellipse
            key={t}
            cx={lx}
            cy={ly}
            rx={70}
            ry={30}
            transform={`rotate(${angle} ${lx} ${ly})`}
            fill={tone('green', 46, progress)}
          />
        );
      })}
      <circle cx={x + 230} cy={g - 50} r={120} fill={tone('green', 44, progress)} />
      <circle cx={x + 390} cy={g - 70} r={150} fill={tone('green', 50, progress)} />
    </svg>
  );
}
