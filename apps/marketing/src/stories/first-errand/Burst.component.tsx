import { interpolate } from 'remotion';
import type { ErrandLayout } from './errand.constants';
import { paper, vivid } from './errand-tone.utils';
import { easeOut } from './max-motion.utils';

const sparks = Array.from({ length: 10 }, (_, i) => i);
const sparkHues = ['gold', 'coral', 'violet', 'blue', 'green'] as const;

type BurstProps = {
  layout: ErrandLayout;
  x: number;
  y: number;
  age: number;
  color: string;
  reach?: number;
};

export function Burst({ layout, x, y, age, color, reach = 1 }: BurstProps) {
  if (age < 0 || age > 34) return null;
  const t = interpolate(age, [0, 34], [0, 1], { easing: easeOut });
  const fade = interpolate(age, [18, 34], [1, 0], { extrapolateLeft: 'clamp' });
  return (
    <svg
      width={layout.width}
      height={layout.height}
      style={{ position: 'absolute', inset: 0, opacity: fade }}
    >
      <circle
        cx={x}
        cy={y}
        r={40 + t * 380 * reach}
        stroke={color}
        strokeWidth={24 * (1 - t) + 2}
        fill="none"
      />
      <circle
        cx={x}
        cy={y}
        r={20 + t * 240 * reach}
        stroke={paper}
        strokeWidth={10 * (1 - t) + 1}
        fill="none"
      />
      {sparks.map((i) => {
        const angle = (i / sparks.length) * Math.PI * 2 + 0.3;
        const distance = 60 + t * 330 * reach;
        return (
          <circle
            key={i}
            cx={x + Math.cos(angle) * distance}
            cy={y + Math.sin(angle) * distance}
            r={16 * (1 - t) + 3}
            fill={vivid(sparkHues[i % sparkHues.length] ?? 'gold', 64, 90)}
          />
        );
      })}
    </svg>
  );
}
