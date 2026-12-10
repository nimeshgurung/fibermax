import { familyColors, palettes } from '../tokens';
import type { ColorScheme, PaletteName } from '../tokens';
import { colorRoles } from './color-roles.utils';
import type { Theme } from './theme.types';

export function createTheme(
  paletteName: PaletteName,
  progress: number,
  scheme: ColorScheme = 'light',
): Theme {
  const palette = palettes[paletteName];
  return {
    palette,
    scheme,
    progress,
    color: colorRoles(palette, progress, scheme),
    family: familyColors(palette, progress),
  };
}
