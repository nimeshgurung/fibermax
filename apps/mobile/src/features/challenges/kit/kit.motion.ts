export const popFrames = {
  offsets: [0, 0.5, 0.75, 1],
  scale: [0.2, 1.22, 0.94, 1],
  opacity: [0, 1, 1, 1],
  play: { length: 560, easing: 'burst' },
} as const;

export const bumpFrames = {
  offsets: [0, 0.5, 1],
  play: { length: 420, easing: 'snap' },
} as const;

export const sparkMotion = {
  count: 9,
  near: 24,
  far: 38,
  length: 560,
  size: 7,
} as const;

export const pageMotion = {
  largeFade: [8, 44],
  barFade: [40, 80],
  miniFade: [54, 80],
} as const;
