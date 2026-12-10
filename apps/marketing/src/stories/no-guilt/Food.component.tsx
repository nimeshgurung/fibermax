import type { CSSProperties } from 'react';
import { foodPaint } from './story-colors.utils';
import type { FoodKind } from './story-colors.utils';

type FoodProps = {
  kind: FoodKind;
  size: number;
  progress?: number;
  style?: CSSProperties;
};

function Blueberry({ fill, shade, shine }: ReturnType<typeof foodPaint>) {
  return (
    <>
      <circle cx="50" cy="54" r="38" fill={fill} />
      <circle cx="50" cy="54" r="38" fill="none" stroke={shade} strokeWidth="3" />
      <path d="M40 30 L50 22 L60 30 L56 38 L44 38 Z" fill={shade} />
      <ellipse cx="34" cy="48" rx="9" ry="13" fill={shine} transform="rotate(-25 34 48)" />
    </>
  );
}

function Raspberry({ fill, shade, shine }: ReturnType<typeof foodPaint>) {
  const beads = [
    [38, 40],
    [62, 40],
    [50, 34],
    [30, 56],
    [50, 54],
    [70, 56],
    [40, 72],
    [60, 72],
    [50, 86],
  ];
  return (
    <>
      <path d="M50 22 C82 22 92 50 76 78 C66 94 34 94 24 78 C8 50 18 22 50 22 Z" fill={shade} />
      {beads.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="12" fill={fill} />
      ))}
      <circle cx="36" cy="38" r="4" fill={shine} />
    </>
  );
}

function Bean({ fill, shade, shine }: ReturnType<typeof foodPaint>) {
  return (
    <>
      <path
        d="M22 40 C22 18 54 12 70 26 C88 42 84 76 60 84 C44 89 44 70 34 66 C24 62 22 52 22 40 Z"
        fill={fill}
        stroke={shade}
        strokeWidth="3"
      />
      <ellipse cx="44" cy="32" rx="12" ry="6" fill={shine} transform="rotate(-20 44 32)" />
    </>
  );
}

function Leaf({ fill, shade, shine }: ReturnType<typeof foodPaint>) {
  return (
    <>
      <path d="M14 86 C14 40 44 14 88 12 C88 58 60 86 14 86 Z" fill={fill} />
      <path d="M18 82 C40 60 58 42 80 20" stroke={shade} strokeWidth="4" fill="none" />
      <path d="M30 40 C36 30 46 24 56 22" stroke={shine} strokeWidth="5" fill="none" />
    </>
  );
}

function Oat({ fill, shade, shine }: ReturnType<typeof foodPaint>) {
  return (
    <>
      <ellipse cx="50" cy="50" rx="22" ry="38" fill={fill} stroke={shade} strokeWidth="3" />
      <path d="M50 18 L50 82" stroke={shade} strokeWidth="2.5" />
      <ellipse cx="40" cy="38" rx="5" ry="12" fill={shine} />
    </>
  );
}

const shapes = {
  blueberry: Blueberry,
  raspberry: Raspberry,
  bean: Bean,
  leaf: Leaf,
  oat: Oat,
};

export function Food({ kind, size, progress = 1, style }: FoodProps) {
  const Shape = shapes[kind];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: 'visible', ...style }}>
      <Shape {...foodPaint(kind, progress)} />
    </svg>
  );
}
