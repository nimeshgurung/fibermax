import { easeIn, span } from '../film';
import { bump, Shadow, Sprite, type Art } from '../storybook';

type DroppedProps = {
  art: Art;
  frame: number;
  lands: number;
  spot: { x: number; y: number; scale: number };
  squash?: number;
  height?: number;
};

const AIRBORNE = 9;

export function Dropped({ art, frame, lands, spot, squash = 0.1, height = 1500 }: DroppedProps) {
  const takeoff = lands - AIRBORNE;
  if (frame < takeoff) return null;
  const down = span(frame, takeoff, lands, easeIn);
  const give = squash * bump(frame, lands, AIRBORNE);
  return (
    <>
      <Shadow x={spot.x} y={spot.y - 6} width={art.w * spot.scale * (0.5 + 0.5 * down)} />
      <Sprite
        art={art}
        at={{ ...spot, y: spot.y - height * (1 - down), sx: 1 + give, sy: 1 - 1.2 * give }}
      />
    </>
  );
}
