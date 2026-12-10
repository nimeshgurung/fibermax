import { describe, expect, it } from 'vitest';
import { createTheme } from './create-theme.utils';

describe('createTheme', () => {
  it('maps fibre progress onto the palette roles', () => {
    const empty = createTheme('tidePool', 0);
    const full = createTheme('tidePool', 1);
    expect(empty.color.primary).toBe('#BAC7C9');
    expect(full.color.primary).toBe('#72D9E8');
    expect(full.color.text).toBe(empty.color.text);
    expect(full.color.outline).toBe('#1621221F');
  });
});
