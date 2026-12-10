import type { BoxShadowValue } from 'react-native';
import { elevation, fixedColors, withAlpha } from '../../tokens';
import type { ColorScheme, ElevationName, ElevationToken, MoodColors } from '../../tokens';

type ShadowTheme = {
  scheme: ColorScheme;
  color: Pick<MoodColors, 'ink' | 'deep'>;
};

const KEY_LAYER: ElevationName = 'low';
const DARK_SHADOW_STRENGTH = 2.5;
const MAX_SHADOW_OPACITY = 0.6;

export function shadowLayers(name: ElevationName): readonly ElevationName[] {
  const token = elevation[name];
  if (token.opacity === 0) return [];
  if (token.offsetY <= elevation[KEY_LAYER].offsetY) return [name];
  return [KEY_LAYER, name];
}

export function shadowColor(token: ElevationToken, theme: ShadowTheme): string {
  if (theme.scheme === 'dark') {
    const opacity = Math.min(MAX_SHADOW_OPACITY, token.opacity * DARK_SHADOW_STRENGTH);
    return withAlpha(fixedColors.black, opacity);
  }
  return withAlpha(theme.color[token.tint], token.opacity);
}

export function surfaceShadow(name: ElevationName, theme: ShadowTheme): BoxShadowValue[] {
  return shadowLayers(name).map((layer) => {
    const token = elevation[layer];
    return {
      offsetX: 0,
      offsetY: token.offsetY,
      blurRadius: token.blur,
      color: shadowColor(token, theme),
    };
  });
}
