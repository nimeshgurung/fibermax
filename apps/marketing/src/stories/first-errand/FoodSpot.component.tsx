import type { FoodKind } from './errand.constants';
import { paper, shadowInk, veil } from './errand-tone.utils';
import { FoodArt, foodGlow } from './FoodArt.component';

type FoodSpotProps = {
  kind: FoodKind;
  x: number;
  y: number;
  size: number;
  rotate?: number;
  glow?: number;
};

export function FoodSpot({ kind, x, y, size, rotate = 0, glow = 1 }: FoodSpotProps) {
  const halo = foodGlow(kind);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        transform: `rotate(${rotate}deg)`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -size * 0.45,
          borderRadius: '50%',
          opacity: glow,
          background: `radial-gradient(circle, ${veil(halo, 0.55)} 0%, ${veil(halo, 0.18)} 42%, ${veil(halo, 0)} 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          filter: `drop-shadow(0 10px 14px ${veil(shadowInk, 0.18)})`,
        }}
      >
        <FoodArt kind={kind} size={size} />
      </div>
    </div>
  );
}

type StickerProps = {
  kind: FoodKind;
  size: number;
  tilt: number;
};

export function FoodSticker({ kind, size, tilt }: StickerProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: paper,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `rotate(${tilt}deg)`,
        boxShadow: `0 12px 28px ${veil(shadowInk, 0.2)}`,
      }}
    >
      <FoodArt kind={kind} size={size * 0.7} />
    </div>
  );
}
