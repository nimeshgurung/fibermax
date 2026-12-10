export const space = {
  none: 0,
  xxxs: 2,
  xxs: 4,
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 56,
} as const;

export const layout = {
  screenGutter: space.xl,
  cardPadding: space.lg,
  groupPadding: space.md,
  sectionGap: space.xxl,
  rowGap: space.md,
} as const;

export type SpaceToken = keyof typeof space;
