import type { SpringStepping } from '../../tokens';

export type FrameSpringPhysics = SpringStepping & {
  stiffness: number;
  damping: number;
  finishPast?: number;
};

export type FrameSpringMotion = {
  current: number;
  toValue: number;
  start: number;
  velocity: number;
};

function step(state: FrameSpringMotion, seconds: number, physics: FrameSpringPhysics) {
  'worklet';
  const slice = physics.substep || seconds;
  let left = seconds;
  while (left > 1e-6) {
    const h = Math.min(left, slice);
    left -= h;
    const pull = -physics.stiffness * (state.current - state.toValue);
    state.velocity += (pull - physics.damping * state.velocity) * h;
    state.current += state.velocity * h;
  }
}

function passed(state: FrameSpringMotion, mark: number | undefined) {
  'worklet';
  if (mark === undefined) return false;
  return (state.current - mark) * (state.toValue - state.start) >= 0;
}

function resting(state: FrameSpringMotion, physics: FrameSpringPhysics) {
  'worklet';
  const near = Math.abs(state.current - state.toValue) <= physics.restDisplacement;
  return near && Math.abs(state.velocity) <= physics.restSpeed;
}

export function advanceFrameSpring(
  state: FrameSpringMotion,
  elapsedMs: number,
  physics: FrameSpringPhysics,
): boolean {
  'worklet';
  step(state, Math.min(physics.maxStep, elapsedMs / 1000), physics);
  if (passed(state, physics.finishPast)) return true;
  if (!resting(state, physics)) return false;
  state.current = state.toValue;
  state.velocity = 0;
  return true;
}
