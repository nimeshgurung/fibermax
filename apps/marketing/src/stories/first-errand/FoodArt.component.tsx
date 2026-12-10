import type { ComponentType } from 'react';
import type { FoodKind } from './errand.constants';
import { paper, veil, vivid } from './errand-tone.utils';

const grains = [
  [40, 24, -32],
  [62, 31, 32],
  [38, 44, -32],
  [64, 51, 32],
  [41, 64, -28],
  [61, 71, 28],
] as const;

function Oats() {
  return (
    <>
      <path
        d="M50 98 C 52 70, 46 40, 52 8"
        stroke={vivid('gold', 40)}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
      {grains.map(([x, y, angle]) => (
        <g key={`${x}-${y}`} transform={`rotate(${angle} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx={8.5} ry={14} fill={vivid('gold', 58, 86)} />
          <ellipse cx={x - 2} cy={y - 4} rx={3} ry={6} fill={veil(paper, 0.45)} />
        </g>
      ))}
    </>
  );
}

const beanSpots = [32, 50, 68] as const;

function Beans() {
  return (
    <>
      <path d="M6 58 C 18 28, 80 26, 94 48 C 82 74, 20 80, 6 58 Z" fill={vivid('green', 46, 70)} />
      <path
        d="M15 56 C 28 40, 74 38, 85 50 C 72 64, 28 68, 15 56 Z"
        fill={vivid('green', 72, 60)}
      />
      {beanSpots.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={53} rx={9.5} ry={7.5} fill={vivid('coral', 42, 70)} />
          <ellipse cx={x - 3} cy={50} rx={3} ry={2} fill={veil(paper, 0.5)} />
        </g>
      ))}
      <path
        d="M92 47 C 97 40, 96 34, 92 30"
        stroke={vivid('green', 36)}
        strokeWidth={4}
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

const berrySpots = [
  [33, 64],
  [66, 62],
  [50, 40],
] as const;

function Berries() {
  return (
    <>
      <ellipse
        cx={62}
        cy={16}
        rx={15}
        ry={7}
        transform="rotate(-24 62 16)"
        fill={vivid('green', 48)}
      />
      {berrySpots.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={18} fill={vivid('violet', 46, 78)} />
          <circle cx={x - 6} cy={y - 6} r={5} fill={veil(paper, 0.55)} />
          <circle cx={x + 3} cy={y + 9} r={2.6} fill={vivid('violet', 28, 60)} />
        </g>
      ))}
    </>
  );
}

const veins = [30, 48, 66] as const;

function Leaf() {
  return (
    <>
      <path d="M50 97 C 10 78, 6 34, 50 4 C 94 34, 90 78, 50 97 Z" fill={vivid('green', 40, 70)} />
      <path d="M50 92 L 50 14" stroke={vivid('green', 72)} strokeWidth={3} strokeLinecap="round" />
      {veins.map((y) => (
        <path
          key={y}
          d={`M50 ${y + 12} L 30 ${y} M50 ${y + 12} L 70 ${y}`}
          stroke={vivid('green', 66)}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      ))}
    </>
  );
}

const art: Record<FoodKind, ComponentType> = {
  oats: Oats,
  beans: Beans,
  berries: Berries,
  leaf: Leaf,
};

export function foodGlow(kind: FoodKind): string {
  const glow: Record<FoodKind, string> = {
    oats: vivid('gold', 62),
    beans: vivid('coral', 60),
    berries: vivid('violet', 62),
    leaf: vivid('green', 56),
  };
  return glow[kind];
}

export function FoodArt({ kind, size }: { kind: FoodKind; size: number }) {
  const Art = art[kind];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible' }}>
      <Art />
    </svg>
  );
}
