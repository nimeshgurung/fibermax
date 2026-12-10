import { withAlpha } from '@fibermax/design-system/tokens';
import { Mascot, mascotFilter } from '../../shared/brand';
import type { MaxState } from './max.motion';
import { maxLayout } from './timeline.constants';

type MaxViewProps = {
  max: MaxState;
  colour: number;
  night: number;
  shadow: string;
  glow: string;
};

const feet = maxLayout.top + maxLayout.size * 0.95;
const footGap = `radial-gradient(ellipse ${maxLayout.size * 0.035}px ${maxLayout.size * 0.03}px at 50% 91.5%, transparent 60%, black 100%)`;

export function MaxView({ max, colour, night, shadow, glow }: MaxViewProps) {
  const lift = Math.max(0, -max.y);
  const shadowScale = 1 - Math.min(0.5, lift / 400);
  const halo = withAlpha(glow, 0.45 * night);
  const tint = `${mascotFilter()} saturate(${0.04 + 1.1 * colour}) brightness(${1 + 0.04 * (1 - colour)})`;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: maxLayout.centerX - 480,
          top: maxLayout.top - 120,
          width: 960,
          height: 960,
          borderRadius: '50%',
          background: `radial-gradient(closest-side, ${halo}, ${withAlpha(glow, 0)})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: maxLayout.centerX - 230,
          top: feet - 30,
          width: 460,
          height: 70,
          borderRadius: '50%',
          background: `radial-gradient(closest-side, ${shadow}, ${withAlpha(shadow, 0)})`,
          transform: `scale(${shadowScale})`,
          opacity: 0.55,
        }}
      />
      <Mascot
        pose={max.pose}
        size={maxLayout.size}
        style={{
          position: 'absolute',
          left: maxLayout.centerX - maxLayout.size / 2,
          top: maxLayout.top,
          transformOrigin: '50% 95%',
          maskImage: footGap,
          transform: `translateY(${max.y}px) rotate(${max.rotate}deg) scale(${max.scaleX}, ${max.scaleY})`,
          filter: `${tint} drop-shadow(0 0 ${40 * night}px ${withAlpha(glow, 0.5 * night)})`,
        }}
      />
    </>
  );
}
