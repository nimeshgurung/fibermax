export type ElevationToken = {
  offsetY: number;
  blur: number;
  opacity: number;
  tint: 'ink' | 'deep';
};

export const elevation = {
  flat: { offsetY: 0, blur: 0, opacity: 0, tint: 'ink' },
  hairline: { offsetY: 0.5, blur: 0, opacity: 0.12, tint: 'ink' },
  low: { offsetY: 1, blur: 3, opacity: 0.07, tint: 'ink' },
  card: { offsetY: 16, blur: 36, opacity: 0.11, tint: 'deep' },
  floating: { offsetY: 6, blur: 16, opacity: 0.16, tint: 'deep' },
  sheet: { offsetY: -12, blur: 40, opacity: 0.14, tint: 'ink' },
  modal: { offsetY: 22, blur: 50, opacity: 0.22, tint: 'ink' },
} as const satisfies Record<string, ElevationToken>;

export type ElevationName = keyof typeof elevation;
