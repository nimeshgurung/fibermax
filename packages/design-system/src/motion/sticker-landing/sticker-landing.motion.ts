import type { EasingToken } from '../../tokens';

export type StickerPose = { tilt: number; rotate: number; scale: number };

type StickerKeyframe = StickerPose & { at: number; easing: EasingToken };

export const stickerLanding: {
  perspective: number;
  from: StickerPose;
  keyframes: readonly StickerKeyframe[];
} = {
  perspective: 500,
  from: { tilt: 30, rotate: -13, scale: 1.26 },
  keyframes: [
    { at: 0.55, easing: 'travel', tilt: 0, rotate: -4, scale: 0.93 },
    { at: 0.8, easing: 'decelerate', tilt: 0, rotate: -8, scale: 1.04 },
    { at: 1, easing: 'linear', tilt: 0, rotate: -7, scale: 1 },
  ],
};

export const stickerRest: StickerPose = { tilt: 0, rotate: -7, scale: 1 };
