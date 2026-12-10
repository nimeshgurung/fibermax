import { clamp01, mix, quadraticPoint, smoothstep } from '../curves';
import type { Point } from '../curves';

export type Rect = Point & { width: number; height: number };

export type FlightPath = { from: Rect; to: Point };

type FlightFrame = Point & {
  width: number;
  height: number;
  scale: number;
  labelOpacity: number;
};

export const foodFlight = {
  bow: 30,
  lift: 90,
  endSize: 24,
  shrinkEnd: 0.45,
  labelFadeRate: 1.8,
  swallowStart: 0.85,
  swallowShrink: 0.5,
} as const;

function rectCentre(rect: Rect): Point {
  'worklet';
  return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
}

export function arcControlPoint(from: Point, to: Point): Point {
  'worklet';
  const side = from.x < to.x ? -1 : 1;
  return {
    x: (from.x + to.x) / 2 + side * foodFlight.bow,
    y: Math.min(from.y, to.y) - foodFlight.lift,
  };
}

export function flightFrame({ from, to }: FlightPath, t: number): FlightFrame {
  'worklet';
  const start = rectCentre(from);
  const point = quadraticPoint(start, arcControlPoint(start, to), to, t);
  const shrink = smoothstep(0, foodFlight.shrinkEnd, t);
  return {
    x: point.x,
    y: point.y,
    width: mix(from.width, foodFlight.endSize, shrink),
    height: mix(from.height, foodFlight.endSize, shrink),
    scale: 1 - smoothstep(foodFlight.swallowStart, 1, t) * foodFlight.swallowShrink,
    labelOpacity: 1 - clamp01(shrink * foodFlight.labelFadeRate),
  };
}
