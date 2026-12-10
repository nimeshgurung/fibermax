import type { DurationToken, EasingToken } from '@fibermax/design-system';

export const easingDurations: Record<EasingToken, DurationToken> = {
  standard: 'standard',
  decelerate: 'moderate',
  accelerate: 'standard',
  sheet: 'emphasized',
  travel: 'long',
  settle: 'emphasized',
  overshoot: 'emphasized',
  pop: 'emphasized',
  linear: 'travel',
  springy: 'pop',
  bounce: 'moderate',
  snap: 'moderate',
  reveal: 'reveal',
  glide: 'standard',
  slide: 'slide',
  knob: 'emphasized',
  turn: 'slide',
  stretch: 'stretch',
  cssEase: 'standard',
  cssEaseIn: 'brief',
  cssEaseOut: 'standard',
  cssEaseInOut: 'travel',
  burst: 'burst',
  arrive: 'rise',
  unfold: 'unveil',
  fold: 'dismiss',
  flipAway: 'flip',
  fill: 'fill',
  lensOpen: 'long',
  lensClose: 'moderate',
  guide: 'long',
  popStrong: 'long',
};

export const reduceMotionModes: readonly { label: string; value: boolean | null }[] = [
  { label: 'System', value: null },
  { label: 'Reduced', value: true },
  { label: 'Full', value: false },
];

export const sceneTargets: readonly { label: string; value: number }[] = [
  { label: 'Empty day', value: 0 },
  { label: 'Halfway', value: 0.5 },
  { label: 'Goal', value: 1 },
];
