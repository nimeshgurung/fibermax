import { easeIn, span } from '../../shared/film';
import { Sprite, type Art } from '../../shared/storybook';

type Point = { x: number; y: number };

export type Toss = { bounce: Point; catcher: Point; lands: number; caught: number };

type BerryCatchProps = { art: Art; frame: number; toss: Toss; scale: number };

const FALL = 9;
const DROP = 1500;
const ARC = 240;
const GULP = 5;

export function BerryCatch({ art, frame, toss, scale }: BerryCatchProps) {
  const { bounce, catcher, lands, caught } = toss;
  if (frame < lands - FALL || frame > caught + GULP) return null;
  const fall = span(frame, lands - FALL, lands, easeIn);
  const t = span(frame, lands, caught, (value) => value);
  const lob = Math.sin(Math.PI * t);
  const gulp = 1 - span(frame, caught, caught + GULP);
  return (
    <Sprite
      art={art}
      at={{
        x: bounce.x + (catcher.x - bounce.x) * t,
        y: bounce.y + (catcher.y - bounce.y) * t - ARC * lob - (1 - fall) * DROP,
        scale: scale * gulp,
        turn: 360 * t,
      }}
    />
  );
}
