import { describe, expect, it } from 'vitest';
import {
  chipColors,
  chipLeadingIcon,
  foodChipAccessibilityLabel,
  foodChipSwatch,
} from './chip.utils';

const swatch = (chip: string) => ({ chip, onChip: '#FFFFFF', microbe: chip, microbeOutline: chip });

const FAMILIES = {
  families: [swatch('#111111'), swatch('#222222'), swatch('#333333')],
  nonPlant: swatch('#999999'),
};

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

describe('foodChipSwatch', () => {
  it('picks the family colour and wraps past the last family', () => {
    expect(foodChipSwatch(FAMILIES, 1).chip).toBe('#222222');
    expect(foodChipSwatch(FAMILIES, 4).chip).toBe('#222222');
    expect(foodChipSwatch(FAMILIES, -1).chip).toBe('#333333');
  });

  it('uses the grey swatch for food that is not a plant', () => {
    expect(foodChipSwatch(FAMILIES, 'nonPlant').chip).toBe('#999999');
  });
});

describe('foodChipAccessibilityLabel', () => {
  it('reads the grams in words', () => {
    expect(foodChipAccessibilityLabel('Oats', 4)).toBe('Oats, 4 grams of fibre');
    expect(foodChipAccessibilityLabel('Coffee', undefined)).toBe('Coffee');
  });
});
