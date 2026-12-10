import { interpolate, spring } from 'remotion';
import { videoFormat } from '../../shared/format';
import { landingHop } from './drops.utils';
import { beats, stage } from './stage.constants';

type MaxPose = 'idle' | 'open' | 'joy' | 'tired';

export type MaxPlacement = {
  pose: MaxPose;
  x: number;
  lift: number;
  size: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
  behind: boolean;
};

const poseBeats: readonly (readonly [number, MaxPose])[] = [
  [0, 'open'],
  [66, 'idle'],
  [214, 'joy'],
  [292, 'tired'],
  [334, 'open'],
  [372, 'idle'],
  [436, 'joy'],
  [500, 'open'],
  [559, 'joy'],
];

const fps = videoFormat.fps;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

function poseAt(frame: number): MaxPose {
  return poseBeats.reduce<MaxPose>((pose, [from, next]) => (frame >= from ? next : pose), 'open');
}

function entrance(frame: number) {
  const arrive = spring({
    frame: frame - beats.maxIn,
    fps,
    config: { damping: 14, stiffness: 70, mass: 0.9 },
  });
  const hops = Math.abs(Math.sin(arrive * Math.PI * 2)) * 80 * (1 - arrive);
  return { x: interpolate(arrive, [0, 1], [-460, stage.maxX]), hops };
}

function slowDayDroop(frame: number): number {
  return interpolate(frame, [288, 300, 330, 342], [0, 1, 1, 0], clamp);
}

export function hugSqueeze(frame: number): number {
  const since = frame - beats.hug - 30;
  if (since < 0) return 0;
  return Math.max(0, Math.sin((since * Math.PI) / 18)) * Math.exp(-since / 40);
}

export function hugReach(frame: number): number {
  return spring({
    frame: frame - beats.hug - 22,
    fps,
    config: { damping: 11, stiffness: 120, mass: 0.8 },
  });
}

export function maxPlacement(frame: number): MaxPlacement {
  const { x, hops } = entrance(frame);
  const hug = spring({ frame: frame - beats.hug, fps, config: { damping: 15, stiffness: 70 } });
  const arc = Math.sin(Math.min(1, hug) * Math.PI) * 600;
  const droop = slowDayDroop(frame);
  const squeeze = hugSqueeze(frame);
  const breath = Math.sin(frame / 9) * 0.014;
  const hopSquash = landingHop(frame) / 900;
  return {
    pose: poseAt(frame),
    x: interpolate(hug, [0, 1], [x, stage.hugX]),
    lift: hops + landingHop(frame) - droop * 6 + hug * stage.hugLift + arc,
    size: interpolate(hug, [0, 1], [stage.maxSize, stage.hugSize]),
    rotation: Math.sin(Math.min(1, hug) * Math.PI) * 14 - droop * 4,
    scaleX: 1 - breath + squeeze * 0.05 - hopSquash,
    scaleY: 1 + breath - squeeze * 0.06 + hopSquash - droop * 0.04,
    behind: hug > 0.5,
  };
}
