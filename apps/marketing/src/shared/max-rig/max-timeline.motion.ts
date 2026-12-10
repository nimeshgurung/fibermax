import { makeBody, STEP } from './max-body.motion';
import { portedMoves } from './max-moves.motion';
import { newMoves } from './max-new-moves.motion';
import type { MaxMove, MoveSpec, MoveState, RigParams } from './max-rig.types';

const FPS = 30;

const MOVES: Record<MaxMove, MoveSpec> = { ...portedMoves, ...newMoves };

const REST: RigParams = {
  real: 0,
  turn: 0,
  blur: 0,
  a: 'idle',
  b: 'idle',
  mix: 0,
  lift: 0,
  shift: 0,
  bend: 0,
  mouth: 0,
  mouthW: 1,
  mouthSrc: 0,
  puff: 0,
  sq: [1, 1],
  ear: [0, 0],
  look: [0, 0],
  lid: [0, 0],
  lidLow: [0, 0],
  gulp: [0, 0],
};

export const maxMoveFrames = (move: MaxMove) => Math.round(MOVES[move].seconds * FPS);

export const maxMoveLoops = (move: MaxMove) => MOVES[move].loop;

function run(spec: MoveSpec, state: MoveState, steps: number): Partial<RigParams> {
  state.body.fired.clear();
  let out: Partial<RigParams> = {};
  for (let i = 1; i <= steps; i++) out = spec.step(state, i * STEP);
  return out;
}

export function maxRigParams(move: MaxMove, frame: number): RigParams {
  const spec = MOVES[move];
  const length = maxMoveFrames(move);
  const local = spec.loop
    ? ((frame % length) + length) % length
    : Math.min(Math.max(frame, 0), length);
  const steps = Math.max(1, Math.round(local / FPS / STEP));
  const state: MoveState = { body: makeBody(), prev: 0 };
  if (spec.loop) run(spec, state, Math.round(spec.seconds / STEP));
  return { ...REST, ...run(spec, state, steps) };
}
