import { Easing, interpolate } from 'remotion';
import { beats, finds, world } from './errand.constants';

export type Pose = 'idle' | 'open' | 'joy' | 'tired';

export type MaxState = {
  x: number;
  lift: number;
  pose: Pose;
  scaleX: number;
  scaleY: number;
  rotate: number;
};

export const ease = Easing.bezier(0.65, 0, 0.35, 1);
export const easeOut = Easing.bezier(0.33, 1, 0.68, 1);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

const journeyFrames = [0, 16, 46, 62, 118, 162, 216, 252, 300, 436, 470];
const journeyXs = [200, 200, 340, 340, 1030, 1030, 2090, 2090, 3350, 3350, 3900];

type Jump = { start: number; duration: number; height: number; crouch: number };

const jumps: readonly Jump[] = [
  { start: 18, duration: 24, height: 80, crouch: 0.6 },
  { start: 316, duration: 22, height: 190, crouch: 0.8 },
  { start: 404, duration: 30, height: 470, crouch: 1.3 },
  { start: 492, duration: 18, height: 110, crouch: 0.7 },
  { start: 582, duration: 16, height: 70, crouch: 0.6 },
];

const poses: readonly (readonly [number, Pose])[] = [
  [0, 'open'],
  [26, 'idle'],
  [104, 'open'],
  [128, 'joy'],
  [152, 'idle'],
  [204, 'open'],
  [224, 'joy'],
  [246, 'idle'],
  [290, 'open'],
  [342, 'tired'],
  [388, 'idle'],
  [398, 'open'],
  [416, 'joy'],
  [440, 'idle'],
  [458, 'open'],
  [484, 'joy'],
  [536, 'idle'],
  [578, 'joy'],
];

export function maxX(frame: number): number {
  if (frame >= beats.whipEnd) {
    return interpolate(
      frame,
      [beats.whipEnd, beats.homeArrive],
      [world.homeEntry, world.homeStop],
      {
        ...clamp,
        easing: easeOut,
      },
    );
  }
  return interpolate(frame, journeyFrames, journeyXs, { ...clamp, easing: ease });
}

function walkFactor(frame: number): number {
  const speed = Math.abs(maxX(frame + 1) - maxX(frame - 1)) / 2;
  return Math.min(1, speed / 5);
}

export function wobble(frame: number, at: number): number {
  const t = frame - at;
  return t < 0 ? 0 : Math.sin(t * 0.55) * Math.exp(-t * 0.16);
}

function jumpArc(frame: number, jump: Jump): number {
  const t = (frame - jump.start) / jump.duration;
  return t <= 0 || t >= 1 ? 0 : jump.height * 4 * t * (1 - t);
}

function crouch(frame: number, jump: Jump): number {
  return interpolate(
    frame,
    [jump.start - 12, jump.start - 2, jump.start, jump.start + 5],
    [0, jump.crouch, -jump.crouch * 0.7, 0],
    clamp,
  );
}

function slump(frame: number): number {
  return interpolate(frame, [340, 352, 378, 392], [0, 1, 1, 0], clamp);
}

function squash(frame: number): number {
  const fromJumps = jumps.reduce(
    (sum, jump) => sum + crouch(frame, jump) + 0.9 * wobble(frame, jump.start + jump.duration),
    0,
  );
  const fromFinds = finds.reduce((sum, find) => sum + 0.6 * wobble(frame, find.at), 0);
  return (fromJumps + fromFinds) * 0.16;
}

function poseAt(frame: number): Pose {
  return poses.reduce<Pose>((pose, [start, next]) => (frame >= start ? next : pose), 'open');
}

export function maxState(frame: number): MaxState {
  const x = maxX(frame);
  const walking = walkFactor(frame);
  const phase = x / 72;
  const sag = slump(frame);
  const breath = Math.sin(frame * 0.18) * 0.02 * sag;
  const lean = interpolate(frame, [290, 300, 312, 318], [0, 1, 1, 0], clamp);
  const doorway = interpolate(frame, [16, 42], [0.84, 1], clamp);
  const squashed = squash(frame) + sag * 0.06 + breath;
  const lift =
    jumps.reduce((sum, jump) => sum + jumpArc(frame, jump), 0) +
    Math.abs(Math.sin(phase)) * 26 * walking -
    sag * 16;
  return {
    x,
    lift,
    pose: poseAt(frame),
    scaleX: doorway * (1 + squashed * 0.7),
    scaleY: doorway * (1 - squashed),
    rotate: Math.sin(phase) * 5 * walking - sag * 5 - lean * 4,
  };
}
