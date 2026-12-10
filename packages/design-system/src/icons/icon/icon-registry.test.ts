import { describe, expect, it } from 'vitest';
import { iconGlyphs, iconNames } from './icon-registry.data';
import type { IconGlyph, IconShape } from './icon.types';
import { iconShapeKey } from './icon.utils';
import { interfaceGlyphs } from './interface-glyphs.data';
import { nibbleGlyphs } from './nibble-glyphs.data';
import { tabGlyphs } from './tab-glyphs.data';

const PATH_DATA = /^M[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/;

const glyphEntries = Object.entries(iconGlyphs) as [string, IconGlyph][];

const statesOf = (glyph: IconGlyph) => [glyph.shapes, ...(glyph.selected ? [glyph.selected] : [])];

const START_POINT = /^M\s*(-?[\d.]+)[\s,]*(-?[\d.]+)/;

const anchorOf = (shape: IconShape): [number, number, number] | undefined => {
  if (shape.kind === 'circle') return [shape.cx, shape.cy, shape.r];
  if (shape.kind === 'date') return [shape.x, shape.y, 0];
  const start = START_POINT.exec(shape.d);
  if (shape.transform || !start) return undefined;
  return [Number(start[1]), Number(start[2]), 0];
};

const fitsViewBox = (shape: IconShape, width: number, height: number) => {
  const anchor = anchorOf(shape);
  if (!anchor) return true;
  const [x, y, reach] = anchor;
  return x - reach >= 0 && y - reach >= 0 && x + reach <= width && y + reach <= height;
};

describe('icon registry', () => {
  it('has no duplicate names across the icon sets', () => {
    const setNames = [nibbleGlyphs, tabGlyphs, interfaceGlyphs].flatMap(Object.keys);
    expect(new Set(setNames).size).toBe(setNames.length);
    expect(iconNames).toHaveLength(setNames.length);
  });

  it('gives every icon name a glyph with at least one shape', () => {
    for (const name of iconNames) {
      expect(iconGlyphs[name].shapes.length).toBeGreaterThan(0);
    }
  });

  it('uses valid viewBoxes that contain every shape anchor', () => {
    for (const [, glyph] of glyphEntries) {
      const [minX, minY, width, height] = glyph.viewBox;
      expect([minX, minY]).toEqual([0, 0]);
      expect(width).toBeGreaterThan(0);
      expect(height).toBeGreaterThan(0);
      for (const shape of statesOf(glyph).flat()) {
        expect(fitsViewBox(shape, width, height)).toBe(true);
      }
    }
  });

  it('uses well-formed path data and positive stroke widths', () => {
    for (const [, glyph] of glyphEntries) {
      for (const shape of statesOf(glyph).flat()) {
        if (shape.kind === 'path') expect(shape.d).toMatch(PATH_DATA);
        if (shape.stroke) expect(shape.stroke.width).toBeGreaterThan(0);
        expect(shape.stroke ?? shape.fill).toBeDefined();
      }
    }
  });

  it('gives every shape in a state a unique key', () => {
    for (const [, glyph] of glyphEntries) {
      for (const shapes of statesOf(glyph)) {
        const keys = shapes.map(iconShapeKey);
        expect(new Set(keys).size).toBe(keys.length);
      }
    }
  });

  it('offers a selected state for every tab icon', () => {
    for (const glyph of Object.values(tabGlyphs)) {
      expect(glyph.selected.length).toBeGreaterThan(0);
    }
  });
});
