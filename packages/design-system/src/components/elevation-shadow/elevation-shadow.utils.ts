import type { BoxShadowValue } from 'react-native';
import type { Theme } from '../../theme';
import { elevation, fixedColors, withAlpha } from '../../tokens';
import type { ElevationName } from '../../tokens';

export function elevationShadow(name: ElevationName, theme: Theme): BoxShadowValue[] {
  const token = elevation[name];
  if (token.opacity === 0) return [];
  const base = theme.scheme === 'dark' ? fixedColors.black : theme.color[token.tint];
  return [
    {
      offsetX: 0,
      offsetY: token.offsetY,
      blurRadius: token.blur,
      color: withAlpha(base, token.opacity),
    },
  ];
}
