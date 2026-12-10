import { defaultPaletteName, moodColors, palettes } from '@fibermax/design-system/tokens';
import type { MoodColors, PaletteName } from '@fibermax/design-system/tokens';

export function brandColors(
  progress: number,
  paletteName: PaletteName = defaultPaletteName,
): MoodColors {
  return moodColors(palettes[paletteName], progress);
}

export function mascotFilter(paletteName: PaletteName = defaultPaletteName): string {
  const palette = palettes[paletteName];
  return `hue-rotate(${palette.mascotHueRotation}deg) brightness(${palette.mascotBrightness})`;
}
