import { sceneColors, withAlpha } from '@fibermax/design-system/tokens';

type ShadowProps = { x: number; y: number; width: number; strength?: number };

export function Shadow({ x, y, width, strength = 0.28 }: ShadowProps) {
  const height = width * 0.22;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - width / 2,
        top: y - height / 2,
        width,
        height,
        borderRadius: '50%',
        background: `radial-gradient(closest-side, ${withAlpha(sceneColors.warmShadow, strength)} 0%, ${withAlpha(sceneColors.warmShadow, 0)} 100%)`,
      }}
    />
  );
}
