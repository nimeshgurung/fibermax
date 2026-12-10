import { describe, expect, it } from 'vitest';
import { fibreValueText, goalCaption, goalRatio, spokenAmount } from './fibre-words.utils';

describe('fibre counter words', () => {
  it('reads the amount against the goal in grams', () => {
    expect(fibreValueText(12, 30)).toBe('12 of 30 grams');
    expect(fibreValueText(12.4, 30)).toBe('12 of 30 grams');
  });

  it('says gram for one', () => {
    expect(spokenAmount(1, 'g')).toBe('1 gram');
    expect(spokenAmount(3, 'portions')).toBe('3 portions');
  });

  it('writes the caption beside the big number', () => {
    expect(goalCaption(30)).toBe('g of 30 g fibre');
  });
});

describe('goal ratio', () => {
  it('stays between empty and full', () => {
    expect(goalRatio(15, 30)).toBe(0.5);
    expect(goalRatio(45, 30)).toBe(1);
    expect(goalRatio(-2, 30)).toBe(0);
    expect(goalRatio(5, 0)).toBe(0);
  });
});
