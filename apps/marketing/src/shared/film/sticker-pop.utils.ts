import { Easing, interpolate } from 'remotion';

const POP = Easing.bezier(0.3, 1.6, 0.5, 1);

export function stickerPop(frame: number, from: number, length = 14): number {
  return interpolate(frame, [from, from + length], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: POP,
  });
}
