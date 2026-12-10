import type { KeyframePlay } from '@fibermax/design-system';

export type Track = { offsets: readonly number[]; values: readonly number[] };

export const newFoodPop = {
  play: { length: 'unveil', easing: 'springy' } satisfies KeyframePlay,
  scale: { offsets: [0, 0.7, 1], values: [0, 1.16, 1] },
  opacity: { offsets: [0, 1], values: [1, 1] },
  delay: 380,
  step: 90,
};

export const newSlotPop = {
  play: { length: 'bloom', easing: 'springy' } satisfies KeyframePlay,
  scale: { offsets: [0, 0.7, 1], values: [0.4, 1.18, 1] },
  opacity: { offsets: [0, 0.7, 1], values: [0.2, 1, 1] },
  delay: 600,
  step: 80,
};

export const paneSlide = {
  play: { length: 'shift', easing: 'glide' } satisfies KeyframePlay,
  shift: 14,
};
