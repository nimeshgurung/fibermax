export type HueFamily = readonly [hueOffset: number, saturationScale: number, lightness: number];

export type PaletteName =
  'tidePool' | 'thirtyPlants' | 'calmBlue' | 'goldenFerment' | 'berryViolet' | 'coral';

export type ColorScheme = 'light' | 'dark';

export type Palette = {
  name: PaletteName;
  label: string;
  hue: number;
  maxSaturation: number;
  deepLightness: number;
  mascotHueRotation: number;
  mascotBrightness: number;
  swatch: string;
  families: readonly HueFamily[];
};

export type MoodColors = {
  brand: string;
  deep: string;
  tint: string;
  soft: string;
  sky: string;
  page: string;
  pageDeep: string;
  ink: string;
  mute: string;
};

export type StatusColors = {
  success: string;
  onSuccess: string;
  warning: string;
  onWarning: string;
  danger: string;
  onDanger: string;
};

export type FamilySwatch = {
  chip: string;
  onChip: string;
  microbe: string;
  microbeOutline: string;
};

export type FamilyColors = {
  families: readonly FamilySwatch[];
  nonPlant: FamilySwatch;
};

export type DayDiscColors = {
  fill: string;
  onFill: string;
};
