import { describe, expect, it } from 'vitest';
import { chipColors, chipLeadingIcon } from './chip.utils';
describe('chipColors', () => {
  it('fills a selected chip with the primary container', () => {
    expect(chipColors(true, false).container).toBe('primaryContainer');
    expect(chipColors(true, false).content).toBe('onPrimaryContainer');
  });

  it('outlines an unselected chip on a raised surface', () => {
    expect(chipColors(false, false)).toEqual({
      container: 'surfaceRaised',
      border: 'outline',
      content: 'text',
    });
  });

  it('dims a disabled chip whether or not it is selected', () => {
    expect(chipColors(true, true).content).toBe('textDisabled');
    expect(chipColors(false, true).content).toBe('textDisabled');
  });
});

describe('chipLeadingIcon', () => {
  it('shows a check when selected so state never rests on colour alone', () => {
    expect(chipLeadingIcon(true, 'sprout')).toBe('check');
    expect(chipLeadingIcon(false, 'sprout')).toBe('sprout');
    expect(chipLeadingIcon(false, undefined)).toBeUndefined();
  });
});
