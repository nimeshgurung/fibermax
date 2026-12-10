import { duration, space } from '@fibermax/design-system';

export const liftMotion = {
  length: duration.travel,
  arcHeight: space.giant,
  liftTilt: -2,
  restTilt: [-3, 2.5, -1.5, 3],
  wordFade: [0.08, 0.4],
  minStartScale: 0.6,
  firstLiftAfterMs: duration.long,
} as const;
