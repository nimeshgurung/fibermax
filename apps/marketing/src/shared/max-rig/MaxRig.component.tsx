import type { PaletteName } from '@fibermax/design-system/tokens';
import { useMemo } from 'react';
import { mascotFilter } from '../brand';
import type { MaxMove } from './max-rig.types';
import { RIG_BOX } from './max-shader.constants';
import { maxRigParams } from './max-timeline.motion';
import { useMaxRig } from './useMaxRig.hook';

type MaxRigProps = {
  move: MaxMove;
  frame: number;
  size: number;
  palette?: PaletteName;
  turn?: number;
};

const MAX_PIXEL_SCALE = 3;

export function MaxRig({ move, frame, size, palette, turn }: MaxRigProps) {
  const k = size / RIG_BOX.art;
  const scale = Math.min(k, MAX_PIXEL_SCALE);
  const params = useMemo(() => {
    const base = maxRigParams(move, frame);
    return turn === undefined ? base : { ...base, real: 1, turn: (turn * Math.PI) / 180 };
  }, [move, frame, turn]);
  const canvas = useMaxRig(params, scale);
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <canvas
        ref={canvas}
        width={Math.round(RIG_BOX.width * scale)}
        height={Math.round(RIG_BOX.height * scale)}
        style={{
          position: 'absolute',
          left: -RIG_BOX.left * k,
          top: -RIG_BOX.top * k,
          width: RIG_BOX.width * k,
          height: RIG_BOX.height * k,
          filter: mascotFilter(palette),
        }}
      />
    </div>
  );
}
