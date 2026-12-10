export const radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 26,
  xxl: 32,
  screen: 50,
  full: 999,
} as const;

export const cornerCurve = 'continuous' as const;

export type RadiusToken = keyof typeof radius;
