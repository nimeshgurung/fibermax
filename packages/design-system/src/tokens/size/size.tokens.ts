export const size = {
  touchTarget: 44,
  hairline: 0.5,
  border: 1,
  focusRing: 2,
} as const;

export const iconSize = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  mic: 36,
  tab: 26,
  action: 29,
  gear: 21,
} as const;

export const controlHeight = {
  compact: 32,
  regular: 44,
  large: 54,
} as const;

export const mascotSize = {
  small: 78,
  pedestal: 112,
  regular: 176,
  hero: 232,
} as const;

export type IconSizeToken = keyof typeof iconSize;
export type ControlHeightToken = keyof typeof controlHeight;
