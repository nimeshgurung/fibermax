import type { IconFill, IconGlyph, IconShape, IconStroke } from './icon.types';

const GRID_28 = [0, 0, 28, 28] as const;

const TAB_STROKE = 1.9;
const current = (width: number): IconStroke => ({ paint: 'current', width });

const round = (value: number) => Number(value.toFixed(3));

function roundedRect(x: number, y: number, size: { width: number; height: number; r: number }) {
  const { width, height, r } = size;
  const corner = (dx: number, dy: number) => `a${r} ${r} 0 0 1 ${dx} ${dy}`;
  return [
    `M${round(x + r)} ${y}h${round(width - 2 * r)}`,
    `${corner(r, r)}v${round(height - 2 * r)}`,
    `${corner(-r, r)}h${round(2 * r - width)}`,
    `${corner(-r, -r)}v${round(2 * r - height)}`,
    `${corner(r, -r)}z`,
  ].join('');
}

const CALENDAR_FRAME: IconShape = {
  kind: 'path',
  d: roundedRect(3.5, 3.5, { width: 21, height: 21.5, r: 6 }),
  stroke: current(TAB_STROKE),
};

const CALENDAR_DAY: IconShape = {
  kind: 'date',
  part: 'day',
  x: 14,
  y: 21.4,
  fontSize: 10,
  weight: 'black',
  fill: { paint: 'current' },
};

const VINE_STEM = 'M9.5 26C9.5 20 15.5 19 14.5 13.5C13.6 8.6 18.5 7.6 19.5 3.8';

const VINE_LEAVES = [
  { x: 10.6, y: 20.6, angle: 200, length: 7, width: 3.2 },
  { x: 14.9, y: 15.6, angle: -18, length: 7, width: 3.2 },
  { x: 14.6, y: 9.6, angle: 205, length: 6, width: 2.8 },
] as const;

const vineLeaves = (fill: IconFill, stroke: IconStroke): IconShape[] =>
  VINE_LEAVES.map(({ x, y, angle, length, width }) => ({
    kind: 'path',
    d: `M0 0Q${length / 2} ${-width} ${length} 0Q${length / 2} ${width} 0 0Z`,
    transform: `translate(${x} ${y}) rotate(${angle})`,
    fill,
    stroke,
  }));

const JAR_BODY =
  'M8.5 8.5h11c1.6 0 2.7 1.2 2.7 2.8v10.4a3.8 3.8 0 0 1-3.8 3.8H9.6a3.8 3.8 0 0 1-3.8-3.8V11.3c0-1.6 1.1-2.8 2.7-2.8z';

const JAR_LID = {
  kind: 'path',
  d: roundedRect(8.6, 3.4, { width: 10.8, height: 4.2, r: 1.6 }),
} as const;

const JAR_BEANS = [
  { cx: 10.3, cy: 19.4, paint: 'beanGreen' },
  { cx: 16.4, cy: 18.6, paint: 'beanRed' },
  { cx: 13.2, cy: 14.6, paint: 'beanYellow' },
] as const;

const CUP_STRAW = 'M3.4 -1.6V-5.6L1 -7.6';
const CUP_BODY = 'M0 0h8l-1 10a1.8 1.8 0 0 1-1.8 1.6H2.8A1.8 1.8 0 0 1 1 10z';
const CUP_LID = 'M-.7 0h9.4a4.7 3.3 0 0 0-9.4 0z';
const CUP_SPOTS = [
  { at: 'translate(4.4 12.4) rotate(16)', juice: 'beanRed' },
  { at: 'translate(23.6 12.4) scale(-1 1) rotate(16)', juice: 'beanGreen' },
] as const;
const deepLine = { paint: 'deep', width: TAB_STROKE } as const;

const restingCup = (at: string): IconShape[] => [
  { kind: 'path', d: CUP_STRAW, transform: at, stroke: current(TAB_STROKE) },
  {
    kind: 'path',
    d: CUP_BODY,
    transform: at,
    fill: { paint: 'current', opacity: 0.1 },
    stroke: current(TAB_STROKE),
  },
  {
    kind: 'path',
    d: CUP_LID,
    transform: at,
    fill: { paint: 'current', opacity: 0.14 },
    stroke: current(TAB_STROKE),
  },
];

const chosenCup = (at: string, juice: 'beanRed' | 'beanGreen'): IconShape[] => [
  { kind: 'path', d: CUP_STRAW, transform: at, stroke: deepLine },
  { kind: 'path', d: CUP_BODY, transform: at, fill: { paint: juice }, stroke: deepLine },
  {
    kind: 'path',
    d: 'M2.1 3.2l.5 5',
    transform: at,
    stroke: { paint: 'onDeep', width: 1.4 },
    opacity: 0.6,
  },
  { kind: 'path', d: CUP_LID, transform: at, fill: { paint: 'deepWash' }, stroke: deepLine },
];

export const tabGlyphs = {
  calendar: {
    viewBox: GRID_28,
    shapes: [
      CALENDAR_FRAME,
      { kind: 'path', d: 'M3.5 10.5h21', stroke: { ...current(1.6), opacity: 0.5 } },
      CALENDAR_DAY,
    ],
    selected: [
      CALENDAR_FRAME,
      {
        kind: 'path',
        d: 'M9.5 3.5h9a6 6 0 0 1 6 6v1H3.5v-1a6 6 0 0 1 6-6z',
        fill: { paint: 'deep' },
        stroke: { paint: 'deep', width: TAB_STROKE },
      },
      {
        kind: 'date',
        part: 'weekday',
        x: 14,
        y: 9,
        fontSize: 5,
        weight: 'extrabold',
        fill: { paint: 'onDeep' },
      },
      CALENDAR_DAY,
    ],
  },
  vine: {
    viewBox: GRID_28,
    shapes: [
      { kind: 'path', d: VINE_STEM, stroke: current(TAB_STROKE) },
      ...vineLeaves({ paint: 'current', opacity: 0.14 }, current(TAB_STROKE)),
      { kind: 'circle', cx: 19.6, cy: 3.6, r: 1.9, fill: { paint: 'current' } },
    ],
    selected: [
      { kind: 'path', d: VINE_STEM, stroke: { paint: 'stem', width: 2 } },
      ...vineLeaves({ paint: 'leaf' }, { paint: 'stem', width: 1.4 }),
      { kind: 'circle', cx: 19.6, cy: 3.6, r: 2.6, fill: { paint: 'deep' } },
      { kind: 'circle', cx: 19, cy: 3, r: 0.8, fill: { paint: 'onDeep' }, opacity: 0.7 },
    ],
  },
  jar: {
    viewBox: GRID_28,
    shapes: [
      {
        kind: 'path',
        d: JAR_BODY,
        fill: { paint: 'current', opacity: 0.1 },
        stroke: current(TAB_STROKE),
      },
      { ...JAR_LID, stroke: current(TAB_STROKE) },
      ...JAR_BEANS.map(({ cx, cy }): IconShape => ({
        kind: 'circle',
        cx,
        cy,
        r: 1.8,
        stroke: current(1.6),
      })),
    ],
    selected: [
      {
        kind: 'path',
        d: JAR_BODY,
        fill: { paint: 'deepWash' },
        stroke: { paint: 'deep', width: TAB_STROKE },
      },
      { ...JAR_LID, fill: { paint: 'deep' }, stroke: { paint: 'deep', width: TAB_STROKE } },
      ...JAR_BEANS.map(({ cx, cy, paint }): IconShape => ({
        kind: 'circle',
        cx,
        cy,
        r: 2.3,
        fill: { paint },
      })),
      { kind: 'path', d: 'M9.3 12v5', stroke: { paint: 'onDeep', width: 1.6 }, opacity: 0.7 },
    ],
  },
  cups: {
    viewBox: GRID_28,
    shapes: CUP_SPOTS.flatMap(({ at }) => restingCup(at)),
    selected: CUP_SPOTS.flatMap(({ at, juice }) => chosenCup(at, juice)),
  },
} satisfies Record<string, IconGlyph>;
