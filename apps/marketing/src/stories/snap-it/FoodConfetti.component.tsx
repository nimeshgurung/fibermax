import { familyColor, fixedColors, palettes, withAlpha } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { random } from 'remotion';
import { clamp01 } from './motion.utils';
import type { Point } from './motion.utils';

type FoodConfettiProps = {
  origin: Point;
  elapsed: number;
  count: number;
  power: number;
  seed: string;
};

const kinds = ['bean', 'berry', 'leaf', 'oat'] as const;
type Kind = (typeof kinds)[number];

const palette = palettes.tidePool;
const kindFamily: Record<Kind, number> = { bean: 7, berry: 5, leaf: 1, oat: 3 };

type PieceArt = { fill: string; shine: string };

function Pod({ fill, shine, rx, ry }: PieceArt & { rx: number; ry: number }) {
  return (
    <>
      <ellipse rx={rx} ry={ry} fill={fill} />
      <ellipse cx={-4} cy={-8} rx={rx * 0.3} ry={ry * 0.3} fill={shine} />
    </>
  );
}

const pieceArt: Record<Kind, (art: PieceArt) => ReactNode> = {
  berry: ({ fill, shine }) => (
    <>
      <circle r={22} fill={fill} />
      <circle cx={-8} cy={-8} r={6} fill={shine} />
    </>
  ),
  leaf: ({ fill, shine }) => (
    <>
      <path d="M0 -28 C 22 -14 20 14 0 28 C -20 14 -22 -14 0 -28 Z" fill={fill} />
      <path d="M0 -20 L0 22" stroke={shine} strokeWidth={3} strokeLinecap="round" />
    </>
  ),
  bean: (art) => <Pod {...art} rx={16} ry={24} />,
  oat: (art) => <Pod {...art} rx={10} ry={18} />,
};

function Piece({ kind }: { kind: Kind }) {
  const fill = familyColor(palette, kindFamily[kind], 1);
  const shine = withAlpha(fixedColors.white, 0.6);
  return (
    <svg width={60} height={60} viewBox="-30 -30 60 60">
      {pieceArt[kind]({ fill, shine })}
    </svg>
  );
}

export function FoodConfetti({ origin, elapsed, count, power, seed }: FoodConfettiProps) {
  if (elapsed < 0) return null;
  const drag = 14;
  const travel = drag * (1 - Math.exp(-elapsed / drag));
  const fade = 1 - clamp01((elapsed - 34) / 22);
  return (
    <>
      {Array.from({ length: count }, (_, index) => {
        const angle = random(`${seed}-a-${index}`) * Math.PI * 2;
        const speed = (16 + random(`${seed}-s-${index}`) * 30) * power;
        const spin = (random(`${seed}-r-${index}`) - 0.5) * 24;
        const kind = kinds[index % kinds.length] ?? 'bean';
        const x = origin.x + Math.cos(angle) * speed * travel;
        const y = origin.y + Math.sin(angle) * speed * travel + 0.22 * elapsed * elapsed;
        const pop = clamp01(elapsed / 5);
        return (
          <div
            key={index}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              opacity: fade,
              transform: `translate(-50%, -50%) rotate(${spin * elapsed + angle * 57}deg) scale(${pop * (0.8 + random(`${seed}-z-${index}`) * 0.7)})`,
            }}
          >
            <Piece kind={kind} />
          </div>
        );
      })}
    </>
  );
}
