import type { ErrandLayout } from './errand.constants';
import { tone, vivid } from './errand-tone.utils';
import type { FlowerSpot } from './landscape.utils';
import { flowerSpots } from './landscape.utils';

const petalHues = ['coral', 'violet', 'gold', 'blue'] as const;
const petalAngles = [0, 72, 144, 216, 288] as const;

type FlowersProps = {
  layout: ErrandLayout;
  cam: number;
  front: boolean;
  progress: number;
  bloom: (spot: FlowerSpot) => number;
};

function Flower({ spot, x, y, grow }: { spot: FlowerSpot; x: number; y: number; grow: number }) {
  const size = 34 * spot.scale;
  const stem = 70 * spot.scale;
  const petal = vivid(petalHues[spot.petal] ?? 'coral', 68, 82);
  return (
    <g transform={`translate(${x} ${y}) scale(${grow}) translate(${-x} ${-y})`}>
      <path
        d={`M ${x} ${y} Q ${x + 8} ${y - stem * 0.5} ${x} ${y - stem}`}
        stroke={vivid('green', 40)}
        strokeWidth={6 * spot.scale}
        fill="none"
        strokeLinecap="round"
      />
      {petalAngles.map((angle) => (
        <circle
          key={angle}
          cx={x + Math.cos((angle * Math.PI) / 180) * size * 0.55}
          cy={y - stem + Math.sin((angle * Math.PI) / 180) * size * 0.55}
          r={size * 0.42}
          fill={petal}
        />
      ))}
      <circle cx={x} cy={y - stem} r={size * 0.34} fill={vivid('gold', 56, 90)} />
    </g>
  );
}

function Tufts({ layout, cam }: { layout: ErrandLayout; cam: number }) {
  const offset = cam * 1.3;
  const first = Math.floor(offset / 300) - 1;
  const tufts = Array.from({ length: 6 }, (_, i) => first + i);
  const bottom = layout.height + 10;
  return (
    <>
      {tufts.map((i) => {
        const x = i * 300 - offset + (i % 3) * 40;
        const h = 150 + (Math.abs(i) % 3) * 50;
        return (
          <path
            key={i}
            d={`M ${x - 60} ${bottom} Q ${x - 50} ${bottom - h * 0.6} ${x - 90} ${bottom - h} Q ${x - 20} ${bottom - h * 0.5} ${x} ${bottom - h * 0.9} Q ${x + 20} ${bottom - h * 0.5} ${x + 80} ${bottom - h * 0.85} Q ${x + 40} ${bottom - h * 0.4} ${x + 60} ${bottom} Z`}
            fill="currentColor"
          />
        );
      })}
    </>
  );
}

export function Flowers({ layout, cam, front, progress, bloom }: FlowersProps) {
  const depth = (layout.height - layout.groundY) / 422;
  return (
    <svg
      width={layout.width}
      height={layout.height}
      style={{ position: 'absolute', inset: 0, color: tone('green', 32, progress) }}
    >
      {flowerSpots
        .filter((spot) => spot.front === front)
        .map((spot) => {
          const x = spot.x - cam;
          const grow = bloom(spot);
          if (x < -120 || x > layout.width + 120 || grow <= 0.001) return null;
          return (
            <Flower
              key={spot.x}
              spot={spot}
              x={x}
              y={layout.groundY + spot.lift * depth}
              grow={grow}
            />
          );
        })}
      {front ? <Tufts layout={layout} cam={cam} /> : null}
    </svg>
  );
}
