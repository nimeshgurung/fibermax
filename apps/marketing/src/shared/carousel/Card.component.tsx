import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import type { CSSProperties, ReactNode } from 'react';
import { brandColors } from '../brand';

type CardProps = { children: ReactNode; style?: CSSProperties; ring?: string };

export function Card({ children, style, ring }: CardProps) {
  const ink = brandColors(1).ink;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 28,
        padding: '24px 32px',
        borderRadius: 40,
        background: fixedColors.white,
        boxShadow: `0 14px 36px ${withAlpha(ink, 0.1)}${ring ? `, 0 0 0 6px ${ring}` : ''}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
