export type HueFamily = readonly [hueOffset: number, saturationScale: number, lightness: number];

export type PaletteName =
  'tidePool' | 'thirtyPlants' | 'calmBlue' | 'goldenFerment' | 'berryViolet' | 'coral';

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
