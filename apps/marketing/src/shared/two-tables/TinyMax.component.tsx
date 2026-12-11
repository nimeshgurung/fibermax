import { easeIn, span } from '../film';
import { Overlay } from '../storybook';
import { MaxMoves } from './MaxMoves.component';

type TinyMaxProps = {
  frame: number;
  lands: number;
  spot: { x: number; y: number; size: number };
  from?: { x: number; y: number };
};

const AIRBORNE = 10;
const FROM_ABOVE = { x: 0, y: -520 };

export function TinyMax({ frame, lands, spot, from = FROM_ABOVE }: TinyMaxProps) {
  const away = 1 - span(frame, lands - AIRBORNE, lands, easeIn);
  return (
    <Overlay>
      <MaxMoves
        cues={[
          [lands - AIRBORNE, 'idle'],
          [lands + 1, 'hop'],
        ]}
        frame={frame}
        at={{ ...spot, x: spot.x + from.x * away, y: spot.y + from.y * away }}
      />
    </Overlay>
  );
}
