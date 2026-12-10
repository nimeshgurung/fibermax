export const iconWeight = {
  light: 0.8,
  regular: 1,
  medium: 1.12,
  semibold: 1.24,
  bold: 1.4,
} as const;

export type IconWeight = keyof typeof iconWeight;

export const OPTICAL_STROKE_EXPONENT = 0.3;
