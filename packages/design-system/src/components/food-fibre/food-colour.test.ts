import { describe, expect, it } from 'vitest';
import { createTheme } from '../../theme/create-theme.utils';
import { contrastRatio } from '../../tokens';
import { foodSwatch, initialOf, readableTextRole } from './food-colour.utils';

const theme = createTheme('tidePool', 0.5);

describe('food family colour', () => {
  it('gives non-plant food the neutral swatch', () => {
    expect(foodSwatch(theme.family, null)).toBe(theme.family.nonPlant);
  });

  it('wraps family numbers around the palette families', () => {
    const count = theme.family.families.length;
    expect(foodSwatch(theme.family, count + 2)).toBe(theme.family.families[2]);
    expect(foodSwatch(theme.family, -1)).toBe(theme.family.families[count - 1]);
  });
});

describe('readable text role', () => {
  it('picks light text on a dark fill', () => {
    const fill = theme.color.ink;
    const role = readableTextRole(fill, theme.color);
    expect(role).toBe('surfaceRaised');
    expect(contrastRatio(theme.color[role], fill)).toBeGreaterThan(4.5);
  });

  it('picks dark text on a pale fill', () => {
    expect(readableTextRole(theme.color.surface, theme.color)).toBe('text');
  });
});

describe('initials', () => {
  it('uppercases the first character and ignores spaces', () => {
    expect(initialOf('  oats')).toBe('O');
    expect(initialOf('')).toBe('');
  });
});
