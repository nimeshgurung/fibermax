import { describe, expect, it } from 'vitest';
import { iconSize } from '../../tokens';
import { iconPaintProps, iconThemeColors, mixHex, resolveIconPaint } from './icon-paint.utils';
import { iconGlyphs } from './icon-registry.data';
import { iconAccessibility, iconDateLabel, iconLayout, iconStrokeScale } from './icon.utils';

const colors = iconThemeColors('#111111', '#204060', '#FFFFFF');

describe('iconStrokeScale', () => {
  it('keeps the drawn stroke at the size the glyph was drawn for', () => {
    expect(iconStrokeScale(24, 24, 'regular')).toBe(1);
  });

  it('thickens strokes optically as the icon shrinks', () => {
    const small = iconStrokeScale(24, iconSize.sm, 'regular');
    const large = iconStrokeScale(24, iconSize.xl, 'regular');
    expect(small).toBeGreaterThan(1);
    expect(large).toBeLessThan(1);
    expect(iconSize.sm * small).toBeLessThan(iconSize.xl * large);
  });

  it('orders weights from light to bold', () => {
    const scales = (['light', 'regular', 'medium', 'semibold', 'bold'] as const).map((weight) =>
      iconStrokeScale(24, iconSize.lg, weight),
    );
    expect([...scales].sort((a, b) => a - b)).toEqual(scales);
  });
});

describe('iconLayout', () => {
  it('defaults to a large regular icon in the text role', () => {
    const layout = iconLayout({ name: 'gear' });
    expect(layout.dimension).toBe(iconSize.lg);
    expect(layout.color).toBe('text');
    expect(layout.viewBox).toBe('0 0 24 24');
    expect(layout.strokeScale).toBe(1);
    expect(layout.shapes).toBe(iconGlyphs.gear.shapes);
  });

  it('swaps in the selected drawing only where one exists', () => {
    expect(iconLayout({ name: 'vine', selected: true }).shapes).toBe(iconGlyphs.vine.selected);
    expect(iconLayout({ name: 'gear', selected: true }).shapes).toBe(iconGlyphs.gear.shapes);
  });

  it('applies size, colour and weight', () => {
    const layout = iconLayout({ name: 'jar', size: 'tab', color: 'textMuted', weight: 'bold' });
    expect(layout.dimension).toBe(iconSize.tab);
    expect(layout.color).toBe('textMuted');
    expect(layout.strokeScale).toBeCloseTo(iconStrokeScale(28, iconSize.tab, 'bold'));
  });
});

describe('iconAccessibility', () => {
  it('hides unlabelled icons from screen readers', () => {
    const hidden = iconAccessibility(undefined);
    expect(hidden.accessible).toBe(false);
    expect(hidden.accessibilityElementsHidden).toBe(true);
    expect(hidden.importantForAccessibility).toBe('no-hide-descendants');
  });

  it('announces labelled icons as images', () => {
    const announced = iconAccessibility('Settings');
    expect(announced.accessible).toBe(true);
    expect(announced.accessibilityRole).toBe('image');
    expect(announced.accessibilityLabel).toBe('Settings');
  });
});

describe('icon paint', () => {
  it('mixes hex colours', () => {
    expect(mixHex('#000000', '#FFFFFF', 0.5)).toBe('#808080');
    expect(mixHex('#336699', '#FFFFFF', 1)).toBe('#336699');
  });

  it('resolves theme and artwork paints', () => {
    expect(resolveIconPaint('current', colors)).toBe('#111111');
    expect(resolveIconPaint('deep', colors)).toBe('#204060');
    expect(resolveIconPaint('deepWash', colors)).toBe(mixHex('#204060', '#FFFFFF', 0.14));
    expect(resolveIconPaint('leaf', colors)).toBe('#4FAF5B');
  });

  it('scales strokes and leaves missing paints empty', () => {
    const stroked = iconPaintProps(
      { kind: 'path', d: 'M0 0h1', stroke: { paint: 'current', width: 2, opacity: 0.5 } },
      colors,
      1.5,
    );
    expect(stroked).toMatchObject({
      stroke: '#111111',
      strokeWidth: 3,
      strokeOpacity: 0.5,
      strokeLinecap: 'round',
      fill: 'none',
    });
    const filled = iconPaintProps(
      {
        kind: 'circle',
        cx: 1,
        cy: 1,
        r: 1,
        fill: { paint: 'deep', rule: 'evenodd' },
        opacity: 0.7,
      },
      colors,
      1,
    );
    expect(filled).toMatchObject({
      stroke: 'none',
      strokeWidth: 0,
      fill: '#204060',
      fillRule: 'evenodd',
      opacity: 0.7,
    });
  });
});

describe('iconDateLabel', () => {
  const wednesday = new Date(2026, 11, 9);

  it('labels the calendar day and weekday', () => {
    expect(iconDateLabel('day', wednesday)).toBe('9');
    expect(iconDateLabel('weekday', wednesday, 'en-GB')).toBe('Wed');
  });
});
