import { fixedColors, moodColors, palettes, withAlpha } from '../tokens';
import type { PaletteName } from '../tokens';
import type { ColorRoles, ColorScheme, Theme } from './theme.types';

function colorRoles(paletteName: PaletteName, progress: number): ColorRoles {
  const mood = moodColors(palettes[paletteName], progress);
  return {
    ...mood,
    background: mood.page,
    backgroundDeep: mood.pageDeep,
    surface: mood.tint,
    surfaceRaised: fixedColors.white,
    surfaceVariant: mood.soft,
    primary: mood.brand,
    primaryStrong: mood.deep,
    onPrimary: fixedColors.white,
    text: mood.ink,
    textMuted: mood.mute,
    outline: withAlpha(mood.ink, 0.12),
    scrim: withAlpha(mood.ink, 0.4),
  };
}

export function createTheme(
  paletteName: PaletteName,
  progress: number,
  scheme: ColorScheme = 'light',
): Theme {
  return {
    palette: palettes[paletteName],
    scheme,
    progress,
    color: colorRoles(paletteName, progress),
  };
}
