import { Mascot } from '../../shared/brand';
import type { ErrandLayout } from './errand.constants';
import { shadowInk, veil } from './errand-tone.utils';
import type { MaxState } from './max-motion.utils';

type MaxFigureProps = Omit<MaxState, 'x'> & {
  layout: ErrandLayout;
  screenX: number;
};

export function MaxFigure({ layout, screenX, lift, pose, scaleX, scaleY, rotate }: MaxFigureProps) {
  const size = layout.maxSize;
  const shadow = Math.max(0.35, 1 - lift / 500);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: screenX - size * 0.3 * shadow,
          top: layout.groundY - 14,
          width: size * 0.6 * shadow,
          height: 34,
          borderRadius: '50%',
          background: veil(shadowInk, 0.16 * shadow),
          filter: 'blur(6px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: screenX - size / 2,
          top: layout.groundY - size * 0.94 - lift,
          width: size,
          height: size,
          transformOrigin: '50% 94%',
          transform: `rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`,
        }}
      >
        <Mascot pose={pose} size={size} />
      </div>
    </>
  );
}
