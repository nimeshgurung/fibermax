import { maxMoveFrames, maxMoveLoops, maxRigParams, type MaxMove } from '../max-rig';

const held: ReadonlySet<MaxMove> = new Set(['trophy', 'wake']);

export function maxFrame(move: MaxMove, frame: number): number {
  const local = Math.max(0, Math.floor(frame));
  if (maxMoveLoops(move)) return local;
  const length = maxMoveFrames(move);
  return held.has(move) ? Math.min(local, length - 1) : local % length;
}

export function maxLift(move: MaxMove, frame: number, size: number): number {
  return (maxRigParams(move, maxFrame(move, frame)).lift * size) / 480;
}
