import { easeIn, span } from '../../shared/film';
import { bump, Shadow, Sprite, type Art } from '../../shared/storybook';

type LandingProps = {
  art: Art;
  frame: number;
  at: number;
  spot: { x: number; y: number; scale: number };
  bounce?: number;
};

const FALL = 9;
const DROP = 1500;

export function Landing({ art, frame, at, spot, bounce = 0.1 }: LandingProps) {
  if (frame < at - FALL) return null;
  const fall = span(frame, at - FALL, at, easeIn);
  const squash = bump(frame, at, 9);
  return (
    <>
      <Shadow x={spot.x} y={spot.y - 6} width={art.w * spot.scale * (0.5 + 0.5 * fall)} />
      <Sprite
        art={art}
        at={{
          ...spot,
          y: spot.y - (1 - fall) * DROP,
          sx: 1 + bounce * squash,
          sy: 1 - bounce * 1.2 * squash,
        }}
      />
    </>
  );
}
