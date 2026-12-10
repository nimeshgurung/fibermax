import { describe, expect, it } from 'vitest';
import { contentSizeCategories, maxFontSizeMultiplier, scaledTypeSize, typeScale } from '.';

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
});
