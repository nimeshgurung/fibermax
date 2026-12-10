import { controlHeight, size, space } from '../../tokens';

export const weekStripMeasure = {
  disc: controlHeight.compact,
  ringGap: space.xxxs,
  ring: space.xxxs,
  todayDot: space.xxs,
  chevron: space.sm,
  stroke: size.focusRing,
} as const;

export const weekStripOpacity = {
  outsideMonth: 0.45,
  futureBorder: 0.35,
} as const;
