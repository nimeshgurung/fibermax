import { withAlpha } from '@fibermax/design-system/tokens';
import { brandColors, Mascot, mascotFilter } from '../../shared/brand';
import type { MascotPose } from './timeline.data';

export type MaxPose = {
  pose: MascotPose;
  x: number;
  y: number;
  size: number;
  squash: number;
  rotate: number;
};

type MaxActorProps = MaxPose & { progress: number };

export function MaxActor({ pose, x, y, size, squash, rotate, progress }: MaxActorProps) {
  const color = brandColors(progress);
  const glow = size * (1.1 + 0.5 * progress);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: x - glow / 2,
          top: y - glow / 2,
          width: glow,
          height: glow,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${withAlpha(color.brand, 0.1 + 0.5 * progress)} 0%, ${withAlpha(color.brand, 0)} 68%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: x - size / 2,
          top: y - size / 2,
          width: size,
          height: size,
          transformOrigin: '50% 92%',
          transform: `rotate(${rotate}deg) scale(${1 + squash}, ${1 - squash})`,
        }}
      >
        <Mascot
          pose={pose}
          size={size}
          style={{ filter: `${mascotFilter()} saturate(${0.25 + 0.75 * progress})` }}
        />
      </div>
    </>
  );
}
