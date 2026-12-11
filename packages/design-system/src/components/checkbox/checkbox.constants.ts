import { controlHeight } from '../../tokens';

export const checkboxGeometry = {
  target: controlHeight.regular,
  box: 26,
  corner: 8,
  outline: 2,
  tick: 18,
  tickStroke: 3.2,
  pressedScale: 0.9,
  emptyScale: 0.6,
} as const;
