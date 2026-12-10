import type {
  ColorScheme,
  DayDiscColors,
  FamilyColors,
  FamilySwatch,
  HueFamily,
  Palette,
} from './color.types';
import { readableOn } from './contrast.utils';
import { hsl, lerp } from './hsl.utils';
import { moodFromProgress } from './mood-colors.utils';
import { fixedColors } from './palette.data';

const CHIP_SATURATION = 62;
const CHIP_MAX_LIGHTNESS = 58;
const OUTLINE_LIGHTNESS_SCALE = 0.42;

function familyEntry(palette: Palette, family: number): HueFamily | undefined {
  return palette.families[family % palette.families.length];
}

function microbeSaturation(progress: number, saturationScale: number): number {
  return lerp(26, 90, moodFromProgress(progress)) * saturationScale;
}

const onColorFor = (palette: Palette, fill: string) =>
  readableOn(fill, [fixedColors.white, hsl(palette.hue, 22, 11), fixedColors.black]);

export function familyColor(palette: Palette, family: number, progress: number): string {
  const entry = familyEntry(palette, family);
  if (!entry) return hsl(palette.hue, 5, 74);
  const [hueOffset, saturationScale, lightness] = entry;
  return hsl(palette.hue + hueOffset, microbeSaturation(progress, saturationScale), lightness);
}

function familySwatch(palette: Palette, entry: HueFamily, progress: number): FamilySwatch {
  const [hueOffset, saturationScale, lightness] = entry;
  const hue = palette.hue + hueOffset;
  const saturation = microbeSaturation(progress, saturationScale);
  const chip = hsl(
    hue,
    CHIP_SATURATION * saturationScale,
    Math.min(CHIP_MAX_LIGHTNESS, lightness - 10),
  );
  return {
    chip,
    onChip: onColorFor(palette, chip),
    microbe: hsl(hue, saturation, lightness),
    microbeOutline: hsl(hue, saturation * 0.9, lightness * OUTLINE_LIGHTNESS_SCALE),
  };
}

function nonPlantSwatch(palette: Palette): FamilySwatch {
  const chip = hsl(palette.hue, 6, 56);
  return {
    chip,
    onChip: onColorFor(palette, chip),
    microbe: hsl(palette.hue, 5, 74),
    microbeOutline: hsl(palette.hue, 6, 46),
  };
}

export function familyColors(palette: Palette, progress: number): FamilyColors {
  return {
    families: palette.families.map((entry) => familySwatch(palette, entry, progress)),
    nonPlant: nonPlantSwatch(palette),
  };
}

export function dayDiscColors(
  palette: Palette,
  goalRatio: number,
  scheme: ColorScheme,
): DayDiscColors {
  const mood = moodFromProgress(goalRatio);
  const fill =
    scheme === 'dark'
      ? hsl(palette.hue, lerp(8, 62, mood), lerp(30, 56, mood))
      : hsl(palette.hue, lerp(10, 76, mood), lerp(82, 67, mood));
  return { fill, onFill: onColorFor(palette, fill) };
}
