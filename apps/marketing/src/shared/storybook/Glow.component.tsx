import { withAlpha } from '@fibermax/design-system/tokens';

type GlowProps = { x: number; y: number; size: number; color: string; strength: number };

export function Glow({ x, y, size, color, strength }: GlowProps) {
  if (strength <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: '50%',
        opacity: Math.min(1, strength),
        mixBlendMode: 'screen',
        background: `radial-gradient(closest-side, ${withAlpha(color, 0.85)} 0%, ${withAlpha(color, 0.4)} 45%, ${withAlpha(color, 0)} 100%)`,
      }}
    />
  );
}
