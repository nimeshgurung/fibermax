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

export function darkMoodColors(palette: Palette, progress: number): MoodColors {
  const mood = moodFromProgress(progress);
  const { hue, maxSaturation } = palette;
  const saturation = lerp(MIN_SATURATION, maxSaturation, mood);
  const pageSaturation = lerp(MIN_PAGE_SATURATION, maxSaturation * 0.8, mood) * 0.5;
  return {
    brand: hsl(hue, saturation * 0.7, lerp(62, 68, mood)),
    deep: hsl(hue - 3, saturation * 0.72, lerp(56, 62, mood)),
    tint: hsl(hue + 4, saturation * 0.3, lerp(11, 12, mood)),
    soft: hsl(hue + 3, saturation * 0.3, lerp(19, 21, mood)),
    sky: hsl(hue + 10, saturation * 0.4, lerp(9, 11, mood)),
    page: hsl(hue + 18, pageSaturation, lerp(7, 9, mood)),
    pageDeep: hsl(hue - 2, pageSaturation, lerp(14, 20, mood)),
    ink: hsl(hue, 18, 94),
    mute: hsl(hue, 8, 56),
  };
}
