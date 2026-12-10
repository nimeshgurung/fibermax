import { interpolate, spring } from 'remotion';
import { beats, finds, world } from './errand.constants';
import { clamp, ease, maxX } from './max-motion.utils';

const fps = 30;
const followLag = 10;
const findWeights = [0.12, 0.2, 0.3, 0.38] as const;

function follow(frame: number): number {
  let sum = 0;
  for (let k = 0; k < followLag; k += 1) sum += maxX(Math.max(0, frame - k));
  return sum / followLag - world.maxScreen;
}

export function cameraX(frame: number): number {
  if (frame >= beats.whipEnd) return world.homeCamera;
  if (frame <= beats.whipStart) return follow(frame);
  return interpolate(
    frame,
    [beats.whipStart, beats.whipEnd],
    [follow(beats.whipStart), world.homeCamera],
    { ...clamp, easing: ease },
  );
}

export function cameraBlur(frame: number): number {
  return Math.abs(cameraX(frame + 1) - cameraX(frame - 1)) * 0.05;
}

export function cameraZoom(frame: number): number {
  if (frame >= beats.whipEnd) {
    return interpolate(frame, [beats.homeArrive - 10, beats.endCard], [1, 1.2], {
      ...clamp,
      easing: ease,
    });
  }
  return interpolate(frame, [6, 84], [1.42, 1], { ...clamp, easing: ease });
}

export function cameraFocus(frame: number): number {
  return frame >= beats.whipEnd ? world.homeStop - world.homeCamera : world.maxScreen;
}

export function pop(frame: number, at: number, damping = 13): number {
  return spring({ frame: frame - at, fps, config: { damping, mass: 0.9 } });
}

export function worldProgress(frame: number): number {
  const found = finds.reduce(
    (sum, find, index) => sum + (findWeights[index] ?? 0) * pop(frame, find.at + 2, 18),
    0,
  );
  return Math.min(1, found);
}

export function bloomFrame(x: number, stage: number): number {
  const find = finds[stage];
  return find ? find.at + 4 + Math.abs(x - find.x) / 26 : beats.total;
}
