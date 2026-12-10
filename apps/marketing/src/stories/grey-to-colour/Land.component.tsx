import type { WorldColors } from './world-colors.utils';

type LandProps = { colors: WorldColors; id: string; frame: number };

type Spot = readonly [x: number, y: number, scale: number];

const hills = {
  far: 'M0 1210 C 160 1120 330 1110 480 1170 C 620 1225 760 1100 1080 1150 L1080 1920 L0 1920 Z',
  mid: 'M0 1330 C 220 1250 420 1280 560 1320 C 720 1365 880 1262 1080 1300 L1080 1920 L0 1920 Z',
  near: 'M0 1452 C 260 1402 820 1402 1080 1452 L1080 1920 L0 1920 Z',
  deep: 'M0 1660 C 300 1615 780 1625 1080 1668 L1080 1920 L0 1920 Z',
} as const;

const leafPath = 'M0 0 C 70 -90 74 -230 0 -330 C -74 -230 -70 -90 0 0 Z';

const trees: readonly Spot[] = [
  [140, 1150, 1],
  [300, 1138, 0.7],
  [850, 1128, 1.1],
  [990, 1160, 0.75],
];

const flowers: readonly Spot[] = [
  [96, 1528, 1.1],
  [236, 1488, 0.8],
  [356, 1556, 0.7],
  [728, 1552, 0.75],
  [860, 1490, 0.85],
  [990, 1540, 1.05],
  [170, 1330, 0.55],
  [930, 1318, 0.55],
];

const leaves: readonly (readonly [x: number, y: number, angle: number, scale: number])[] = [
  [30, 1960, -26, 1.25],
  [170, 1990, 8, 1],
  [1050, 1960, 24, 1.3],
  [900, 1990, -6, 0.95],
];

const berries: readonly Spot[] = [
  [-40, -40, 1],
  [12, -66, 0.9],
  [50, -24, 1.1],
  [-10, 4, 0.85],
  [70, 20, 0.9],
];

const fireflies = Array.from({ length: 12 }, (_, index) => ({
  x: 80 + ((index * 389) % 920),
  y: 1240 + ((index * 173) % 520),
  phase: index * 2.3,
}));

function Tree({ spot, colors }: { spot: Spot; colors: WorldColors }) {
  const [x, y, scale] = spot;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x={-7} y={-70} width={14} height={80} rx={7} fill={colors.trunk} />
      <circle cx={0} cy={-110} r={62} fill={colors.leaf} />
      <circle cx={-16} cy={-126} r={34} fill={colors.leafLight} />
    </g>
  );
}

function Flower({ spot, colors, index }: { spot: Spot; colors: WorldColors; index: number }) {
  const [x, y, scale] = spot;
  const grow = scale * (0.3 + 0.7 * colors.growth);
  const petal = colors.flowers[index % colors.flowers.length];
  return (
    <g transform={`translate(${x} ${y}) scale(${grow})`}>
      <path d="M0 0 C 6 -40 -6 -80 0 -120" stroke={colors.leaf} strokeWidth={8} fill="none" />
      <path d="M0 -40 C 30 -60 50 -50 56 -36 C 36 -24 16 -26 0 -40 Z" fill={colors.leafLight} />
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle
          key={angle}
          cx={Math.cos((angle * Math.PI) / 180) * 30}
          cy={-150 + Math.sin((angle * Math.PI) / 180) * 30}
          r={26}
          fill={petal}
        />
      ))}
      <circle cx={0} cy={-150} r={18} fill={colors.flowerHeart} />
    </g>
  );
}

function Bush({ x, y, flip, colors }: { x: number; y: number; flip: number; colors: WorldColors }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip} 1)`}>
      <circle cx={-60} cy={10} r={110} fill={colors.leaf} />
      <circle cx={60} cy={-30} r={120} fill={colors.leaf} />
      <circle cx={10} cy={-90} r={90} fill={colors.leafLight} />
      {berries.map(([bx, by, size]) => (
        <circle
          key={`${bx}-${by}`}
          cx={bx}
          cy={by}
          r={size * (8 + 10 * colors.growth)}
          fill={colors.berry}
        />
      ))}
    </g>
  );
}

function Fireflies({ colors, frame, id }: { colors: WorldColors; frame: number; id: string }) {
  if (colors.night <= 0) return null;
  return (
    <g opacity={colors.night}>
      {fireflies.map((fly) => {
        const x = fly.x + Math.sin(frame / 23 + fly.phase) * 40;
        const y = fly.y + Math.cos(frame / 31 + fly.phase) * 30;
        const flicker = 0.5 + 0.5 * Math.sin(frame / 6 + fly.phase);
        return (
          <g key={fly.phase} opacity={flicker}>
            <circle cx={x} cy={y} r={22} fill={colors.firefly} filter={`url(#${id}-glow)`} />
            <circle cx={x} cy={y} r={6} fill={colors.moon} />
          </g>
        );
      })}
    </g>
  );
}

function Blooms({ colors }: { colors: WorldColors }) {
  return (
    <g>
      {flowers.map((spot, index) => (
        <Flower key={`${spot[0]}-${spot[1]}`} spot={spot} colors={colors} index={index} />
      ))}
    </g>
  );
}

export function Land({ colors, id, frame }: LandProps) {
  return (
    <g>
      <defs>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
      </defs>
      <path d={hills.far} fill={colors.hillFar} />
      {trees.map((spot) => (
        <Tree key={`${spot[0]}-${spot[1]}`} spot={spot} colors={colors} />
      ))}
      <path d={hills.mid} fill={colors.hillMid} />
      <path d={hills.near} fill={colors.ground} />
      <path d={hills.deep} fill={colors.groundDeep} />
      {colors.night > 0 ? (
        <g opacity={colors.night} filter={`url(#${id}-glow)`}>
          <Blooms colors={colors} />
        </g>
      ) : null}
      <Blooms colors={colors} />
      <Bush x={70} y={1720} flip={1} colors={colors} />
      <Bush x={1010} y={1740} flip={-1} colors={colors} />
      {leaves.map(([x, y, angle, scale]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
          <path d={leafPath} fill={colors.leafLight} />
          <path d="M0 0 L0 -300" stroke={colors.leaf} strokeWidth={6} />
        </g>
      ))}
      <Fireflies colors={colors} frame={frame} id={id} />
    </g>
  );
}
