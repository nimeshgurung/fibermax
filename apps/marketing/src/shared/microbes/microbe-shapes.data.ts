type Point = readonly [number, number];

export type ShapePart =
  | { kind: 'line'; from: Point; to: Point; width: number }
  | { kind: 'dot'; at: Point; radius: number }
  | { kind: 'curve'; points: readonly number[]; width: number };

const line = (from: Point, to: Point, width: number): ShapePart => ({
  kind: 'line',
  from,
  to,
  width,
});
const dot = (x: number, y: number, radius: number): ShapePart => ({
  kind: 'dot',
  at: [x, y],
  radius,
});
const curve = (points: readonly number[], width: number): ShapePart => ({
  kind: 'curve',
  points,
  width,
});

export const microbeShapes: readonly (readonly ShapePart[])[] = [
  [line([-5, 0], [5, 0], 8)],
  [line([-11, 0], [11, 0], 6)],
  [dot(0, 0, 5.6)],
  [dot(-4.5, 0, 4.6), dot(4.5, 0, 4.6)],
  [-2, -1, 0, 1, 2].map((k) => dot(k * 6.4, Math.sin(k * 1.1 + 1) * 2.2, 3.5)),
  [curve([-9, 3, 0, -8, 9, 3], 6.5)],
  [curve([-13, 0, -9.75, -7, -6.5, 0, -3.25, 7, 0, 0, 3.25, -7, 6.5, 0, 9.75, 7, 13, 0], 4)],
  [line([0, 0], [-8, 0], 6), line([0, 0], [6, -5.5], 6), line([0, 0], [6, 5.5], 6)],
  [dot(-4, -3, 4), dot(4, -3, 4), dot(0, 3.5, 4), dot(-7.5, 4, 3.2), dot(7.5, 3.6, 3.2)],
  [curve([-6, 0, -10, -4, -14, 0, -18, 4, -22, 0], 1.3), line([-3, 0], [3, 0], 9)],
];
