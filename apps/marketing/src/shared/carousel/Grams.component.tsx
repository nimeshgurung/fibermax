import { withAlpha } from '@fibermax/design-system/tokens';
import type { CSSProperties } from 'react';
import { brandColors } from '../brand';

type GramsProps = {
  grams: number;
  size: number;
  sign?: boolean;
  colour?: string;
  style?: CSSProperties;
};

export function Grams({ grams, size, sign = false, colour, style }: GramsProps) {
  const ink = colour ?? brandColors(1).ink;
  return (
    <span style={{ fontSize: size, fontWeight: 900, color: ink, letterSpacing: -1, ...style }}>
      {sign ? '+' : ''}
      {grams}
      <span style={{ fontSize: size * 0.55, fontWeight: 800, color: withAlpha(ink, 0.6) }}> g</span>
    </span>
  );
}
