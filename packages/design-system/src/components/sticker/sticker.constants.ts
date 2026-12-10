import { controlHeight, space } from '../../tokens';

const THUMB = controlHeight.large - space.sm;

export const stickerMeasure = {
  thumb: { dimension: THUMB, dieCut: space.xxxs },
  large: { dimension: THUMB * 2, dieCut: space.xxs },
} as const;

export type StickerSize = keyof typeof stickerMeasure;

export const STICKER_SHADOW_OPACITY = 0.3;
