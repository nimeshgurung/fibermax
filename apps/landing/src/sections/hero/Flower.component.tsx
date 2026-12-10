import type { CSSProperties } from 'react';

type FlowerProps = {
  index: number;
  left: number;
  bottom: number;
  size: number;
};

const PETAL_ANGLES = [0, 72, 144, 216, 288];

export function Flower({ index, left, bottom, size }: FlowerProps) {
  const style = {
    '--i': index,
    '--flower-size': size,
    left: `${left}%`,
    bottom: `${bottom}%`,
    color: `var(--flower-${(index % 4) + 1})`,
  } as CSSProperties;
  return (
    <svg className="flower" style={style} viewBox="0 0 40 64" aria-hidden="true">
      <path className="flower__stem" d="M20 64 C 20 50 22 40 20 24" />
      <path className="flower__leaf" d="M20 50 C 30 44 34 38 34 34 C 26 34 22 40 20 50 Z" />
      {PETAL_ANGLES.map((angle) => (
        <ellipse
          key={angle}
          cx="20"
          cy="12"
          rx="6"
          ry="9"
          fill="currentColor"
          transform={`rotate(${angle} 20 20)`}
        />
      ))}
      <circle className="flower__heart" cx="20" cy="20" r="5" />
    </svg>
  );
}
