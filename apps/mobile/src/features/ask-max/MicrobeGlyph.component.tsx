import { familyColors, fixedColors, useTheme, withAlpha } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

const GROW = 4.2;
const WIGGLE = 1;
const TURN = (-0.5 * 180) / Math.PI;

type Stroke =
  { kind: 'line'; d: string; width: number } | { kind: 'dot'; x: number; y: number; r: number };

const line = (d: string, width: number): Stroke => ({ kind: 'line', d, width });
const dot = (x: number, y: number, r: number): Stroke => ({ kind: 'dot', x, y, r });

function quad(points: readonly number[]): string {
  let d = `M${points[0]} ${points[1]}`;
  for (let index = 2; index < points.length; index += 4) {
    d += `Q${points[index]} ${points[index + 1]} ${points[index + 2]} ${points[index + 3]}`;
  }
  return d;
}

const shapes: readonly (readonly Stroke[])[] = [
  [line('M-5 0L5 0', 8)],
  [line('M-11 0L11 0', 6)],
  [dot(0, 0, 5.6)],
  [dot(-4.5, 0, 4.6), dot(4.5, 0, 4.6)],
  [-2, -1, 0, 1, 2].map((step) => dot(step * 6.4, Math.sin(step * 1.1 + WIGGLE) * 2.2, 3.5)),
  [line(quad([-9, 3, 0, -8, 9, 3]), 6.5)],
  [line(quad([-13, 0, -9.75, -7, -6.5, 0, -3.25, 7, 0, 0, 3.25, -7, 6.5, 0, 9.75, 7, 13, 0]), 4)],
  [line('M0 0L-8 0', 6), line('M0 0L6 -5.5', 6), line('M0 0L6 5.5', 6)],
  [dot(-4, -3, 4), dot(4, -3, 4), dot(0, 3.5, 4), dot(-7.5, 4, 3.2), dot(7.5, 3.6, 3.2)],
  [
    line(
      quad([-6, 0, -10, -4 + Math.sin(WIGGLE) * 3, -14, 0, -18, 4 - Math.sin(WIGGLE) * 3, -22, 0]),
      1.3,
    ),
    line('M-3 0L3 0', 9),
  ],
];

function strokes(shape: readonly Stroke[], paint: string, grow: number): ReactNode[] {
  return shape.map((stroke) =>
    stroke.kind === 'dot' ? (
      <Circle
        key={`${stroke.x},${stroke.y}`}
        cx={stroke.x}
        cy={stroke.y}
        r={stroke.r + grow / 2}
        fill={paint}
      />
    ) : (
      <Path
        key={stroke.d}
        d={stroke.d}
        stroke={paint}
        strokeWidth={stroke.width + grow}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  );
}

type MicrobeGlyphProps = { kind: number; dimension: number };

export function MicrobeGlyph({ kind, dimension }: MicrobeGlyphProps) {
  const { palette } = useTheme();
  const swatches = familyColors(palette, 1).families;
  const swatch = swatches[kind % swatches.length];
  const shape = shapes[kind % shapes.length] ?? [];
  if (!swatch) return null;
  return (
    <Svg width={dimension} height={dimension} viewBox="0 0 22 22">
      <G transform={`translate(11 11) rotate(${TURN}) scale(0.62)`}>
        {strokes(shape, swatch.microbeOutline, GROW)}
        {strokes(shape, swatch.microbe, 0)}
        <Circle cx={-1.5} cy={-1.6} r={1.3} fill={withAlpha(fixedColors.white, 0.4)} />
      </G>
    </Svg>
  );
}
