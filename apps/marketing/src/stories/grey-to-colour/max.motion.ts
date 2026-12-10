import { Easing, interpolate, spring } from 'remotion';
import { videoFormat } from '../../shared/format';
import { beats, hopCues, meals, poseCues } from './timeline.constants';
import type { MaxPose } from './timeline.constants';

export type MaxState = {
  pose: MaxPose;
  y: number;
  scaleX: number;
  scaleY: number;
  rotate: number;
};

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const hopLength = 17;

function poseAt(frame: number): MaxPose {
  let pose: MaxPose = 'tired';
  for (const [start, cue] of poseCues) {
    if (frame >= start) pose = cue;
  }
  return pose;
}

function gulpSquash(frame: number): number {
  return meals.reduce((total, meal) => {
    if (frame < meal.eat || frame > meal.eat + 45) return total;
    const settle = spring({
      frame: frame - meal.eat,
      fps: videoFormat.fps,
      config: { damping: 7, mass: 0.7, stiffness: 170 },
    });
    return total + (1 - settle);
  }, 0);
}

function anticipation(frame: number): number {
  return meals.reduce(
    (total, meal) =>
      total +
      interpolate(frame, [meal.eat - 24, meal.eat - 9, meal.eat - 2], [0, 1, 0], {
        ...clamp,
        easing: Easing.bezier(0.45, 0, 0.55, 1),
      }),
    0,
  );
}

function hopHeight(frame: number): number {
  return hopCues.reduce((total, [start, hops, height]) => {
    const local = frame - start;
    if (local < 0 || local >= hops * hopLength) return total;
    const index = Math.floor(local / hopLength);
    const phase = (local % hopLength) / hopLength;
    return total + height * (1 - index * 0.28) * Math.sin(Math.PI * phase);
  }, 0);
}

function landingSquash(frame: number): number {
  return hopCues.reduce((total, [start, hops]) => {
    const local = frame - start;
    if (local < 0 || local >= hops * hopLength + 8) return total;
    const phase = (local % hopLength) / hopLength;
    return total + interpolate(phase, [0, 0.2, 0.88, 1], [0.7, 0, 0, 0.7]);
  }, 0);
}

function slump(frame: number): number {
  return interpolate(
    frame,
    [beats.dipStart + 8, beats.dipStart + 50, beats.snack - 26, beats.snack - 10],
    [0, 1, 1, 0],
    { ...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1) },
  );
}

function curl(frame: number): number {
  return interpolate(frame, [beats.nightStart + 14, beats.nightStart + 70], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });
}

function sleepiness(frame: number): number {
  return interpolate(frame, [beats.breakfast - 30, beats.breakfast - 18], [1, 0], clamp);
}

export function maxAt(frame: number): MaxState {
  const squash = gulpSquash(frame) + landingSquash(frame);
  const lift = anticipation(frame);
  const sag = slump(frame);
  const rest = curl(frame);
  const sleepy = sleepiness(frame);
  const breathRate = rest > 0.5 || sleepy > 0 ? 26 : 11;
  const breath = Math.sin(frame / breathRate) * (0.012 + 0.012 * Math.max(rest, sleepy));
  return {
    pose: poseAt(frame),
    y: -hopHeight(frame) - lift * 34 + sag * 46 + rest * 96 + sleepy * 12,
    scaleX: 1 + squash * 0.1 - lift * 0.03 + rest * 0.09 - breath * 0.5,
    scaleY: 1 - squash * 0.13 + lift * 0.06 - sag * 0.05 - rest * 0.17 + breath,
    rotate: -sag * 5 + rest * 9 + sleepy * Math.sin(frame / 20) * 2.5,
  };
}
