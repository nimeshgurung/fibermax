import type { MoodColors, Palette } from './color.types';
import { hsl, lerp } from './hsl.utils';

const MOOD_EASING = 0.62;
const MIN_SATURATION = 14;
const MIN_PAGE_SATURATION = 30;

export function moodFromProgress(progress: number): number {
  return Math.min(1, Math.max(0, progress)) ** MOOD_EASING;
}

export function moodColors(palette: Palette, progress: number): MoodColors {
  const mood = moodFromProgress(progress);
  const { hue, maxSaturation, deepLightness } = palette;
  const saturation = lerp(MIN_SATURATION, maxSaturation, mood);
  const pageSaturation = lerp(MIN_PAGE_SATURATION, maxSaturation * 0.8, mood);
  return {
    brand: hsl(hue, saturation * 0.86, lerp(76, 68, mood)),
    deep: hsl(hue - 3, saturation * 0.72, lerp(deepLightness + 6, deepLightness, mood)),
    tint: hsl(hue + 4, saturation * 0.75, 96.5),
    soft: hsl(hue + 3, saturation * 0.8, 91),
    sky: hsl(hue + 10, saturation * 0.9, lerp(92, 89, mood)),
    page: hsl(hue + 18, pageSaturation, lerp(92, 90, mood)),
    pageDeep: hsl(hue - 2, pageSaturation * 0.9, lerp(80, 72, mood)),
    ink: hsl(hue, 22, 11),
    mute: hsl(hue, 8, 50),
  };
}

export function familyColor(palette: Palette, family: number, progress: number): string {
  const entry = palette.families[family % palette.families.length];
  if (!entry) return hsl(palette.hue, 5, 74);
  const [hueOffset, saturationScale, lightness] = entry;
  const saturation = lerp(26, 90, moodFromProgress(progress)) * saturationScale;
  return hsl(palette.hue + hueOffset, saturation, lightness);
}
