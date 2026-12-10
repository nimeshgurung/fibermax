import type { Theme } from '../../theme';
import { elevation, fixedColors, withAlpha } from '../../tokens';
import type { ElevationName } from '../../tokens';

type ShadowTheme = Pick<Theme, 'scheme'> & { color: Pick<Theme['color'], 'ink' | 'deep'> };

export function controlShadow(name: ElevationName, theme: ShadowTheme): string | undefined {
  const level = elevation[name];
  if (level.opacity === 0) return undefined;
  const tint = theme.scheme === 'dark' ? fixedColors.black : theme.color[level.tint];
  return `0px ${level.offsetY}px ${level.blur}px ${withAlpha(tint, level.opacity)}`;
}
