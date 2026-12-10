import { describe, expect, it } from 'vitest';
import {
  contentSizeCategories,
  maxFontSizeMultiplier,
  resizedType,
  scaledTypeSize,
  typeScale,
} from '.';

describe('typography', () => {
  it('scales every role with the text size setting, up to its own largest size', () => {
    const failures = Object.entries(typeScale).flatMap(([role, style]) => {
      const sizes = contentSizeCategories.map(
        (category) => scaledTypeSize(style, category.fontScale).fontSize,
      );
      const atDefault = scaledTypeSize(style, 1);
      const largest = scaledTypeSize(style, maxFontSizeMultiplier(style) * 10);
      return [
        atDefault.fontSize === style.fontSize && atDefault.lineHeight === style.lineHeight
          ? []
          : [`${role} changes at the default size`],
        sizes.every((size, index) => index === 0 || size >= (sizes[index - 1] ?? 0))
          ? []
          : [`${role} shrinks as the setting grows`],
        (sizes[0] ?? 0) < style.fontSize ? [] : [`${role} does not shrink for small settings`],
        largest.fontSize === style.maxFontSize ? [] : [`${role} grows past its largest size`],
      ].flat();
    });
    expect(failures).toEqual([]);
  });

  it('resizes a role to an exact size and keeps its weight and growth room', () => {
    const resized = resizedType(typeScale.subheadline, 14, 19.6);
    expect(resized).toMatchObject({ fontSize: 14, lineHeight: 19.6, weight: 'semibold' });
    expect(maxFontSizeMultiplier(resized)).toBe(maxFontSizeMultiplier(typeScale.subheadline));
    expect(resizedType(typeScale.subheadline, 30).lineHeight).toBe(40);
    expect(resizedType(typeScale.caption1, 13, 13).letterSpacing).toBe(0);
    expect(resizedType(typeScale.hero, 54, 48.6, -0.04).letterSpacing).toBe(-2.16);
  });
});
