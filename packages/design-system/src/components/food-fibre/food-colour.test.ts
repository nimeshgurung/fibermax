import { describe, expect, it } from 'vitest';
import { createTheme } from '../../theme/create-theme.utils';
import { foodSwatch, initialOf } from './food-colour.utils';

const theme = createTheme('tidePool', 0.5);

describe('food family colour', () => {
  it('gives non-plant food the neutral swatch', () => {
    expect(foodSwatch(theme.family, null)).toBe(theme.family.nonPlant);
  });

  it('wraps family numbers around the palette families', () => {
    const count = theme.family.families.length;
    expect(foodSwatch(theme.family, 1)).toBe(theme.family.families[1]);
    expect(foodSwatch(theme.family, count + 2)).toBe(theme.family.families[2]);
    expect(foodSwatch(theme.family, -1)).toBe(theme.family.families[count - 1]);
  });
});

describe('initials', () => {
  it('uppercases the first character and ignores spaces', () => {
    expect(initialOf('  oats')).toBe('O');
    expect(initialOf('')).toBe('');
  });
});
