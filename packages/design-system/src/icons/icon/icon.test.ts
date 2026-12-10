import { describe, expect, it } from 'vitest';
import { iconLayout, iconNames, iconWeight } from '.';
import type { IconWeight } from '.';

type Shape = ReturnType<typeof iconLayout>['shapes'][number];

const PATH_DATA = /^M[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/;
const START_POINT = /^M\s*(-?[\d.]+)[\s,]*(-?[\d.]+)/;

function anchorOf(shape: Shape): [number, number, number] | undefined {
  if (shape.kind === 'circle') return [shape.cx, shape.cy, shape.r];
  if (shape.kind === 'date') return [shape.x, shape.y, 0];
  const start = START_POINT.exec(shape.d);
  if (shape.transform || !start) return undefined;
  return [Number(start[1]), Number(start[2]), 0];
}

function startsInside(shape: Shape, width: number, height: number): boolean {
  const [x, y, reach] = anchorOf(shape) ?? [width / 2, height / 2, 0];
  return Math.min(x, y) - reach >= 0 && x + reach <= width && y + reach <= height;
}

const SHAPE_CHECKS: readonly (readonly [
  string,
  (shape: Shape, w: number, h: number) => boolean,
])[] = [
  ['starts outside the viewBox', (shape, w, h) => !startsInside(shape, w, h)],
  ['has malformed path data', (shape) => shape.kind === 'path' && !PATH_DATA.test(shape.d)],
  ['has neither stroke nor fill', (shape) => !shape.stroke && !shape.fill],
  ['has a stroke with no width', (shape) => (shape.stroke?.width ?? 1) <= 0],
];

const shapeProblems = (shape: Shape, width: number, height: number) =>
  SHAPE_CHECKS.filter(([, fails]) => fails(shape, width, height)).map(([problem]) => problem);

describe('icon', () => {
  it('lays out every icon, plain and selected, as drawable shapes inside its viewBox', () => {
    const failures = iconNames.flatMap((name) =>
      [false, true].flatMap((selected) => {
        const layout = iconLayout({ name, selected });
        const [minX, minY, width = 0, height = 0] = layout.viewBox.split(' ').map(Number);
        const problems = [
          minX !== 0 || minY !== 0 || width <= 0 || height <= 0 ? 'has a bad viewBox' : '',
          layout.shapes.length === 0 ? 'has no shapes' : '',
          ...layout.shapes.flatMap((shape) => shapeProblems(shape, width, height)),
        ].filter(Boolean);
        return problems.map((problem) => `${name}${selected ? ' selected' : ''} ${problem}`);
      }),
    );
    expect(failures).toEqual([]);
  });

  it('thickens strokes optically as an icon shrinks, and orders the weights light to bold', () => {
    const small = iconLayout({ name: 'gear', size: 'sm' }).strokeScale;
    const regular = iconLayout({ name: 'gear' }).strokeScale;
    const large = iconLayout({ name: 'gear', size: 'xl' }).strokeScale;
    expect(small).toBeGreaterThan(regular);
    expect(regular).toBe(1);
    expect(large).toBeLessThan(regular);
    const weights = Object.keys(iconWeight) as IconWeight[];
    const scales = weights.map((weight) => iconLayout({ name: 'gear', weight }).strokeScale);
    expect(scales).toEqual([...scales].sort((a, b) => a - b));
  });
});
