import { describe, expect, it } from 'vitest';
import { createTheme } from '../../theme/create-theme.utils';
import { elevation, fixedColors, withAlpha } from '../../tokens';
import { elevationShadow } from './elevation-shadow.utils';

describe('elevation shadow', () => {
  it('casts no shadow when flat', () => {
    expect(elevationShadow('flat', createTheme('coral', 0))).toEqual([]);
  });

  it('tints light-mode shadows with the palette', () => {
    const theme = createTheme('coral', 1);
    const [shadow] = elevationShadow('floating', theme);
    expect(shadow?.offsetY).toBe(elevation.floating.offsetY);
    expect(shadow?.blurRadius).toBe(elevation.floating.blur);
    expect(shadow?.color).toBe(withAlpha(theme.color.deep, elevation.floating.opacity));
  });

  it('uses black shadows in dark mode', () => {
    const [shadow] = elevationShadow('low', createTheme('coral', 1, 'dark'));
    expect(shadow?.color).toBe(withAlpha(fixedColors.black, elevation.low.opacity));
  });
});
