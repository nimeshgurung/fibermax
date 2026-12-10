import {
  defaultPaletteName,
  fixedColors,
  hsl,
  mix,
  moodFromProgress,
  palettes,
  withAlpha,
} from '@fibermax/design-system/tokens';

const palette = palettes[defaultPaletteName];

const hue = {
  teal: 0,
  sea: 1,
  blue: 2,
  green: 3,
  coral: 4,
  gold: 5,
  violet: 6,
} as const;

type HueName = keyof typeof hue;

function familyHue(name: HueName): readonly [number, number] {
  const entry = palette.families[hue[name]];
  return entry ? [palette.hue + entry[0], entry[1]] : [palette.hue, 1];
}

export function vivid(name: HueName, lightness: number, saturation = 80): string {
  const [familyHueValue, scale] = familyHue(name);
  return hsl(familyHueValue, saturation * scale, lightness);
}

export function tone(name: HueName, lightness: number, progress: number): string {
  const grey = hsl(palette.hue, 6, lightness);
  return mix(grey, vivid(name, lightness), moodFromProgress(progress));
}

export function veil(color: string, alpha: number): string {
  return withAlpha(color, alpha);
}

export const paper = fixedColors.white;
export const shadowInk = fixedColors.black;
