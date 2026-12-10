import type { PaletteName } from '@fibermax/design-system/tokens';
import { MaxRig, type MaxMove } from '../max-rig';
import { maxFrame } from './max-frame.utils';

type MaxActorProps = {
  move: MaxMove;
  frame: number;
  at: { x: number; y: number; size: number };
  palette: PaletteName;
};

export function MaxActor({ move, frame, at, palette }: MaxActorProps) {
  return (
    <div style={{ position: 'absolute', left: at.x - at.size / 2, top: at.y - at.size }}>
      <MaxRig move={move} frame={maxFrame(move, frame)} size={at.size} palette={palette} />
    </div>
  );
}
