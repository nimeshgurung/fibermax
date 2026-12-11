import type { IconGlyph, IconShape, IconStroke } from './icon.types';

const GRID_24 = [0, 0, 24, 24] as const;

const current = (width: number): IconStroke => ({ paint: 'current', width });

const line = (d: string, width: number): IconShape => ({ kind: 'path', d, stroke: current(width) });

const lineGlyph = (d: string, width: number): IconGlyph => ({
  viewBox: GRID_24,
  shapes: [line(d, width)],
});

const ROW_STROKE = 2.2;

export const interfaceGlyphs = {
  gear: {
    viewBox: GRID_24,
    shapes: [
      line(
        'M12 2.8l1.7 1.6 2.3-.4.9 2.2 2.2.9-.4 2.3 1.6 1.7-1.6 1.7.4 2.3-2.2.9-.9 2.2-2.3-.4L12 21.2l-1.7-1.6-2.3.4-.9-2.2-2.2-.9.4-2.3L3.7 12l1.6-1.7-.4-2.3 2.2-.9.9-2.2 2.3.4z',
        2.1,
      ),
      { kind: 'circle', cx: 12, cy: 12, r: 3.2, stroke: current(2.1) },
    ],
  },
  'mic-line': {
    viewBox: GRID_24,
    shapes: [
      line('M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z', 2.3),
      line('M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21', 2.3),
    ],
  },
  check: lineGlyph('M5 12.5l4.5 4.5L19 7.5', 2.6),
  'check-badge': {
    viewBox: [0, 0, 20, 20],
    shapes: [
      { kind: 'circle', cx: 10, cy: 10, r: 10, fill: { paint: 'current', opacity: 0.22 } },
      line('M5.6 10.4l3 3 5.8-6.6', 2.4),
    ],
  },
  'arrow-right': lineGlyph('M4 12h15M13 6l6 6-6 6', 2.6),
  'arrow-up': lineGlyph('M12 20V5M6 11l6-6 6 6', 2.6),
  'chevron-left': lineGlyph('M14.5 6l-6 6 6 6', 3),
  'chevron-right': lineGlyph('M9.5 6l6 6-6 6', 3),
  'chevron-down': lineGlyph('M6 9.5l6 6 6-6', 3),
  'chevron-up': lineGlyph('M6 14.5l6-6 6 6', 3),
  minus: lineGlyph('M5 12h14', 3),
  plus: lineGlyph('M5 12h14M12 5v14', 3),
  star: {
    viewBox: GRID_24,
    shapes: [
      {
        kind: 'path',
        d: 'M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z',
        fill: { paint: 'current' },
      },
    ],
  },
  flag: {
    viewBox: [0, 0, 30, 34],
    shapes: [
      line('M3 33V3', 2.6),
      {
        kind: 'path',
        d: 'M4 3.5h21l-5 6.5 5 6.5H4z',
        fill: { paint: 'deep' },
        stroke: { paint: 'onDeep', width: 1.6 },
      },
    ],
  },
  target: {
    viewBox: GRID_24,
    shapes: [
      { kind: 'circle', cx: 12, cy: 12, r: 8, stroke: current(ROW_STROKE) },
      { kind: 'circle', cx: 12, cy: 12, r: 4, stroke: current(ROW_STROKE) },
      {
        kind: 'circle',
        cx: 12,
        cy: 12,
        r: 0.9,
        fill: { paint: 'current' },
        stroke: current(ROW_STROKE),
      },
    ],
  },
  sprout: lineGlyph(
    'M12 21v-9M12 12c0-4.2 3-6.6 7.2-6.6 0 4.2-3 6.6-7.2 6.6zM12 14.5c0-3.4-2.4-5.4-5.8-5.4 0 3.4 2.4 5.4 5.8 5.4z',
    ROW_STROKE,
  ),
  speech: {
    viewBox: GRID_24,
    shapes: [
      line(
        'M5.5 5.5h13a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5h-7l-4.5 3.5v-3.5H5.5A1.5 1.5 0 0 1 4 15V7a1.5 1.5 0 0 1 1.5-1.5z',
        ROW_STROKE,
      ),
      line('M9 11h.01M12 11h.01M15 11h.01', 2.8),
    ],
  },
  replay: {
    viewBox: GRID_24,
    shapes: [
      line('M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 3.8v3.6h3.6', ROW_STROKE),
      {
        kind: 'path',
        d: 'M10.4 9.4v5.2l4.2-2.6z',
        fill: { paint: 'current' },
        stroke: current(ROW_STROKE),
      },
    ],
  },
  'trend-up': lineGlyph('M5 18l5-5 3.5 3.5L20 9M15 9h5v5', ROW_STROKE),
  sunrise: lineGlyph(
    'M3.5 18.5h17M7 18.5a5 5 0 0 1 10 0M12 6v3M5.7 9.7l1.9 1.9M18.3 9.7l-1.9 1.9',
    ROW_STROKE,
  ),
  sliders: {
    viewBox: GRID_24,
    shapes: [
      line('M4 7h9M17 7h3M4 17h3M11 17h9', ROW_STROKE),
      { kind: 'circle', cx: 15, cy: 7, r: 2.2, stroke: current(ROW_STROKE) },
      { kind: 'circle', cx: 9, cy: 17, r: 2.2, stroke: current(ROW_STROKE) },
    ],
  },
} satisfies Record<string, IconGlyph>;
