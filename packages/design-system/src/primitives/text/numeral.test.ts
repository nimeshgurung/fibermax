import { describe, expect, it } from 'vitest';
import { formatNumeral, spokenNumeral, unitSuffix, unitVariantFor } from './numeral.utils';

describe('numeral', () => {
  it('rounds to the requested fraction digits', () => {
    expect(formatNumeral(18.4)).toBe('18');
    expect(formatNumeral(7, 1)).toMatch(/^7.0$/);
  });

  it('keeps the unit on the same line as the number', () => {
    expect(unitSuffix('g')).toBe(' g');
    expect(unitSuffix(undefined)).toBe('');
  });

  it('shrinks the unit only next to the big numbers', () => {
    expect(unitVariantFor('hero')).toBe('title1');
    expect(unitVariantFor('display')).toBe('title2');
    expect(unitVariantFor('title2')).toBe('title2');
  });

  it('speaks the unit as a word', () => {
    expect(spokenNumeral('18', 'grams')).toBe('18 grams');
    expect(spokenNumeral('3', undefined)).toBe('3');
  });
});
