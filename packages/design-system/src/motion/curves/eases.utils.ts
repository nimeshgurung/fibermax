export function backOut(t: number): number {
  'worklet';
  return 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
}

export function cubicOut(t: number): number {
  'worklet';
  return 1 - (1 - t) ** 3;
}

export function quadInOut(t: number): number {
  'worklet';
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

export function sinePulse(t: number): number {
  'worklet';
  return Math.sin(Math.PI * t);
}
