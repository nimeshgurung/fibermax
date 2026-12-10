export type Point = { x: number; y: number };

export function clamp01(value: number): number {
  'worklet';
  return Math.min(1, Math.max(0, value));
}

export function mix(from: number, to: number, amount: number): number {
  'worklet';
  return from + (to - from) * amount;
}

export function smoothstep(start: number, end: number, value: number): number {
  'worklet';
  const t = clamp01((value - start) / (end - start));
  return t * t * (3 - 2 * t);
}

export function quadraticPoint(from: Point, control: Point, to: Point, t: number): Point {
  'worklet';
  const rest = 1 - t;
  return {
    x: rest * rest * from.x + 2 * rest * t * control.x + t * t * to.x,
    y: rest * rest * from.y + 2 * rest * t * control.y + t * t * to.y,
  };
}

export function approachDuration(ratePerSecond: number): number {
  return Math.round((10_000 * Math.LN2) / ratePerSecond);
}

export function segmentDurations(offsets: readonly number[], total: number): number[] {
  return offsets.map(
    (offset, index) => Math.round(offset * total) - Math.round((offsets[index - 1] ?? 0) * total),
  );
}
