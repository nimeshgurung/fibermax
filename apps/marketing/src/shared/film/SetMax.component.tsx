import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { MaxRig, type MaxMove } from '../max-rig';
import { maxFrame, maxLift } from './max-frame.utils';
import { useMaxPalette } from './max-palette.context';

type SetMaxProps = {
  move: MaxMove;
  frame: number;
  at: { x: number; y: number; size: number };
  grade?: string;
};

const FEET = 0.045;

export function SetMax({ move, frame, at, grade }: SetMaxProps) {
  const palette = useMaxPalette();
  const lift = Math.max(0, maxLift(move, frame, at.size));
  const air = Math.min(1, lift / (at.size * 0.3));
  const wide = at.size * (0.56 - air * 0.16);
  const ground = at.y - at.size * FEET;
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: at.x - wide / 2,
          top: ground - at.size * 0.075,
          width: wide,
          height: at.size * 0.15,
          borderRadius: '50%',
          background: `radial-gradient(closest-side, ${withAlpha(fixedColors.black, 0.42 - air * 0.2)} 0%, ${withAlpha(fixedColors.black, 0.2 - air * 0.1)} 55%, ${withAlpha(fixedColors.black, 0)} 100%)`,
          filter: `blur(${at.size * (0.012 + air * 0.02)}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: at.x - at.size * 0.17,
          top: ground - at.size * 0.02,
          width: at.size * 0.34,
          height: at.size * 0.04,
          borderRadius: '50%',
          background: withAlpha(fixedColors.black, 0.4 * (1 - air)),
          filter: `blur(${at.size * 0.008}px)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: at.x - at.size / 2,
          top: at.y - at.size,
          filter: grade,
        }}
      >
        <MaxRig move={move} frame={maxFrame(move, frame)} size={at.size} palette={palette} />
      </div>
    </>
  );
}
