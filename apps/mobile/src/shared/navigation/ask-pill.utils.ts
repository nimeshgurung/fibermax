export type ScrollTrack = { prev: number; anchor: number; dir: number };

const NEAR_TOP = 24;
const TRAVEL = 14;

export function pillCollapseStep(
  track: ScrollTrack,
  y: number,
): { track: ScrollTrack; mini: boolean | null } {
  'worklet';
  const step = Math.sign(y - track.prev);
  const turned = step !== 0 && step !== track.dir;
  const next = {
    prev: y,
    anchor: turned ? track.prev : track.anchor,
    dir: turned ? step : track.dir,
  };
  if (y < NEAR_TOP) return { track: next, mini: false };
  const travelled = (y - next.anchor) * next.dir;
  return { track: next, mini: travelled > TRAVEL ? next.dir > 0 : null };
}
