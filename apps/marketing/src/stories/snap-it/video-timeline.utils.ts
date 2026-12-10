import { interpolate } from 'remotion';
import type { MaxPose } from './MaxActor.component';
import { clamp01, quadPoint, ramp, ringOut, springAt } from './motion.utils';
import type { Point } from './motion.utils';
import type { MascotPose, Round } from './timeline.data';
import { beats, hops, posesFromFrame, rounds, videoStage } from './timeline.data';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

export function worldProgress(frame: number): number {
  let previous = 0;
  let progress = 0;
  for (const round of rounds) {
    const grow = springAt(frame, round.gulp + 4, { damping: 20, stiffness: 50 });
    progress += (round.progressTo - previous) * grow;
    previous = round.progressTo;
  }
  return progress;
}

export function gramsAt(frame: number): number {
  return rounds.reduce(
    (total, round) => total + round.meal.grams * ramp(frame, round.gulp + 8, round.gulp + 46),
    0,
  );
}

function poseAt(frame: number): MascotPose {
  return posesFromFrame.reduce<MascotPose>(
    (pose, [start, next]) => (frame >= start ? next : pose),
    'tired',
  );
}

function hopHeight(frame: number): number {
  return hops.reduce((lift, hop) => {
    const elapsed = frame - hop.start;
    if (elapsed < 0 || elapsed > 15 * hop.count) return lift;
    return lift + hop.height * Math.abs(Math.sin((Math.PI * elapsed) / 15));
  }, 0);
}

function roundSquash(frame: number, round: Round, index: number): number {
  const crouch =
    ramp(frame, round.launch - 10, round.launch) *
    (1 - ramp(frame, round.launch, round.launch + 5));
  const reach = -0.05 * ramp(frame, round.launch + 6, round.gulp) * (frame < round.gulp ? 1 : 0);
  const chewing = frame - round.gulp - 6;
  const chew = chewing > 0 && chewing < 20 ? 0.05 * Math.abs(Math.sin((chewing * Math.PI) / 7)) : 0;
  return 0.06 * crouch + reach + ringOut(frame - round.gulp, 0.15 + 0.07 * index) + chew;
}

export function payoffAt(frame: number): number {
  return clamp01((worldProgress(frame) - rounds[0].progressTo) / (1 - rounds[0].progressTo));
}

export function maxPoseAt(frame: number): MaxPose {
  const progress = worldProgress(frame);
  const payoff = payoffAt(frame);
  const end = springAt(frame, beats.endIn, { damping: 15, stiffness: 70 });
  const squash = rounds.reduce((sum, round, index) => sum + roundSquash(frame, round, index), 0);
  return {
    pose: poseAt(frame),
    x: videoStage.max.x,
    y: interpolate(end, [0, 1], [videoStage.max.y + 120 * payoff, 720]) - hopHeight(frame),
    size: videoStage.max.size * (1 + 0.1 * progress + 0.25 * payoff) * (1 + 0.1 * end),
    squash: squash + 0.012 * Math.sin(frame / 9),
    rotate: rounds.reduce((sum, round) => sum + ringOut(frame - round.gulp - 2, 5, 10), 0),
  };
}

export function mouthAt(frame: number): Point {
  const max = maxPoseAt(frame);
  return { x: max.x + 0.052 * max.size, y: max.y + 0.125 * max.size };
}

type StickerState = {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  lift: number;
  sheen: number;
};

function restingSticker(frame: number, round: Round): StickerState {
  const lift = springAt(frame, round.lift, { damping: 9, stiffness: 150, mass: 0.8 });
  const press = interpolate(
    frame,
    [round.lift - 6, round.lift - 1, round.lift + 4],
    [0, 1, 0],
    clamp,
  );
  const bob =
    Math.sin((frame - round.lift) / 7) * 7 * ramp(frame, round.lift + 12, round.lift + 22);
  const dip = ramp(frame, round.launch - 9, round.launch);
  return {
    x: 0,
    y: -80 * lift + bob + 46 * dip,
    scale: (1 + (round.liftScale - 1) * lift) * (1 - 0.035 * press - 0.05 * dip),
    rotate: -6 * lift + 8 * dip,
    lift,
    sheen: ramp(frame, round.lift + 4, round.lift + 24),
  };
}

export function stickerAt(frame: number, round: Round): StickerState {
  if (frame < round.launch) return restingSticker(frame, round);
  const rest = restingSticker(round.launch, round);
  const mouth = mouthAt(round.gulp);
  const end = { x: mouth.x - videoStage.plate.x, y: mouth.y - videoStage.plate.y };
  const start = { x: 0, y: rest.y };
  const control = { x: round.arcX, y: end.y - 420 };
  const t = clamp01((frame - round.launch) / (round.gulp - round.launch));
  const point = quadPoint(start, control, end, t);
  const turn = t * t * (3 - 2 * t);
  return {
    ...rest,
    x: point.x,
    y: point.y,
    scale: rest.scale * (1 - 0.88 * (1 - (1 - t) ** 1.7)),
    rotate: 2 + round.spin * turn,
  };
}

export function roundAt(frame: number, round: Round) {
  const enter = springAt(frame, round.plateIn, { damping: 14, stiffness: 110 });
  const reveal = springAt(frame, round.frameIn, { damping: 12, stiffness: 160 });
  const shot = frame > round.shutter;
  const fade = ramp(frame, round.lift + 6, round.lift + 28);
  return {
    visible: frame >= round.plateIn - 1 && frame < round.gulp,
    plate: {
      x: round.enter.x * (1 - enter),
      y: round.enter.y * (1 - enter),
      rotate: round.enter.rotate * (1 - enter),
    },
    shot,
    photo: {
      opacity: 1 - fade,
      scale: (1 - 0.08 * fade) * (1 + 0.03 * (1 - ramp(frame, round.shutter, round.shutter + 8))),
    },
    finder: {
      reveal: reveal * (1 - ramp(frame, round.lift, round.lift + 10)),
      dim:
        ramp(frame, round.frameIn, round.frameIn + 12) *
        (1 - ramp(frame, round.lift + 2, round.lift + 18)),
      press: interpolate(
        frame,
        [round.shutter - 5, round.shutter - 1, round.shutter + 4],
        [0, 1, 0],
        clamp,
      ),
      flash: interpolate(
        frame,
        [round.shutter, round.shutter + 1, round.shutter + 10],
        [0, 1, 0],
        clamp,
      ),
    },
  };
}
