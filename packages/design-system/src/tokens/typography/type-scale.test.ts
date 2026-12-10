import { describe, expect, it } from 'vitest';
import { maxFontSizeMultiplier, scaledTypeSize } from './type-scale.utils';
import { contentSizeCategories, typeScale } from './typography.tokens';

const largestCategory = contentSizeCategories[contentSizeCategories.length - 1];

describe('typeScale', () => {
  it('keeps every line tall enough for Figtree ascenders and descenders', () => {
    for (const style of Object.values(typeScale)) {
      expect(style.lineHeight / style.fontSize).toBeGreaterThanOrEqual(1.07);
    }
  });

  it('marks only the title roles as headings and only hero and display as numerals', () => {
    const headings = Object.entries(typeScale).filter(([, style]) => style.heading);
    const numerals = Object.entries(typeScale).filter(([, style]) => style.numeric);
    expect(headings.map(([name]) => name)).toEqual(['largeTitle', 'title1', 'title2', 'title3']);
    expect(numerals.map(([name]) => name)).toEqual(['hero', 'display']);
  });

  it('lets reading text grow further than titles and numbers', () => {
    const body = maxFontSizeMultiplier(typeScale.body);
    expect(maxFontSizeMultiplier(typeScale.largeTitle)).toBeLessThan(body);
    expect(maxFontSizeMultiplier(typeScale.hero)).toBeLessThan(
      maxFontSizeMultiplier(typeScale.largeTitle),
    );
    expect(maxFontSizeMultiplier(typeScale.caption2)).toBeGreaterThan(body);
  });
});

describe('scaledTypeSize', () => {
  it('leaves the default text size untouched', () => {
    expect(scaledTypeSize(typeScale.body, 1)).toEqual({
      fontSize: 17,
      lineHeight: 22,
      letterSpacing: 0,
    });
  });

  it('caps each role at its largest accessibility size', () => {
    expect(scaledTypeSize(typeScale.body, largestCategory?.fontScale ?? 0).fontSize).toBe(53);
    expect(scaledTypeSize(typeScale.hero, largestCategory?.fontScale ?? 0).fontSize).toBe(64);
  });

  it('shrinks text for the smaller categories', () => {
    expect(scaledTypeSize(typeScale.footnote, 0.823)).toEqual({
      fontSize: 10.7,
      lineHeight: 14.81,
      letterSpacing: 0,
    });
  });
});
