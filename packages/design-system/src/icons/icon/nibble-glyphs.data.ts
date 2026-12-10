import type { IconGlyph } from './icon.types';

const GRID_24 = [0, 0, 24, 24] as const;

export const nibbleGlyphs = {
  mic: {
    viewBox: GRID_24,
    shapes: [
      {
        kind: 'path',
        d: 'M7 7.5A5 5 0 0 1 14.11 2.97A2 2 0 0 0 14.3 6.2A2.1 2.1 0 0 0 17 9V10A5 5 0 0 1 7 10z',
        fill: { paint: 'current' },
      },
      {
        kind: 'path',
        d: 'M4.6 11.5a7.4 7.4 0 0 0 14.8 0M12 19v2',
        stroke: { paint: 'current', width: 2 },
      },
    ],
  },
  camera: {
    viewBox: GRID_24,
    shapes: [
      {
        kind: 'path',
        d: 'M10.1 4h3.8q.7 0 1.05.6L16.1 6.5h.4A2.2 2.2 0 0 0 18.6 9.2A2.2 2.2 0 0 0 21.5 11.2V17a3 3 0 0 1-3 3h-13a3 3 0 0 1-3-3V9.5a3 3 0 0 1 3-3h2.4l1.15-1.9q.35-.6 1.05-.6zM12 9.4a3.8 3.8 0 1 0 0 7.6a3.8 3.8 0 0 0 0-7.6z',
        fill: { paint: 'current', rule: 'evenodd' },
      },
      { kind: 'circle', cx: 12, cy: 13.2, r: 1.6, fill: { paint: 'current' } },
    ],
  },
  close: {
    viewBox: GRID_24,
    shapes: [
      {
        kind: 'path',
        d: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
        stroke: { paint: 'current', width: 3 },
      },
    ],
  },
  shutter: {
    viewBox: GRID_24,
    shapes: [
      { kind: 'circle', cx: 12, cy: 12, r: 9, stroke: { paint: 'current', width: 2 } },
      { kind: 'circle', cx: 12, cy: 12, r: 5.6, fill: { paint: 'current' } },
    ],
  },
} satisfies Record<string, IconGlyph>;
