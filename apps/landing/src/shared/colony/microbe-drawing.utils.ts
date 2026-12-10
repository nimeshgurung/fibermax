import { fixedColors, hsl, palettes, withAlpha } from '@fibermax/design-system/tokens';
import type { Palette } from '@fibermax/design-system/tokens';
import { lerp, TAU } from './colony-math.utils';

export const palette: Palette = palettes.tidePool;

const OUTLINE_GROW = 4.2;
const HIGHLIGHT = withAlpha(fixedColors.white, 0.4);

type Pen = {
  line: (from: readonly [number, number], to: readonly [number, number], width: number) => void;
  dot: (x: number, y: number, radius: number) => void;
  curve: (points: readonly number[], width: number) => void;
};

type ShapeDrawing = (pen: Pen, wiggle: number) => void;

const SHAPES: readonly ShapeDrawing[] = [
  (pen) => {
    pen.line([-5, 0], [5, 0], 8);
  },
  (pen) => {
    pen.line([-11, 0], [11, 0], 6);
  },
  (pen) => {
    pen.dot(0, 0, 5.6);
  },
  (pen) => {
    pen.dot(-4.5, 0, 4.6);
    pen.dot(4.5, 0, 4.6);
  },
  (pen, wiggle) => {
    for (let k = -2; k <= 2; k++) pen.dot(k * 6.4, Math.sin(k * 1.1 + wiggle) * 2.2, 3.5);
  },
  (pen) => {
    pen.curve([-9, 3, 0, -8, 9, 3], 6.5);
  },
  (pen) => {
    pen.curve([-13, 0, -9.75, -7, -6.5, 0, -3.25, 7, 0, 0, 3.25, -7, 6.5, 0, 9.75, 7, 13, 0], 4);
  },
  (pen) => {
    pen.line([0, 0], [-8, 0], 6);
    pen.line([0, 0], [6, -5.5], 6);
    pen.line([0, 0], [6, 5.5], 6);
  },
  (pen) => {
    pen.dot(-4, -3, 4);
    pen.dot(4, -3, 4);
    pen.dot(0, 3.5, 4);
    pen.dot(-7.5, 4, 3.2);
    pen.dot(7.5, 3.6, 3.2);
  },
  (pen, wiggle) => {
    const sway = Math.sin(wiggle) * 3;
    pen.curve([-6, 0, -10, -4 + sway, -14, 0, -18, 4 - sway, -22, 0], 1.3);
    pen.line([-3, 0], [3, 0], 9);
  },
];

function penFor(context: CanvasRenderingContext2D, grow: number): Pen {
  return {
    line: (from, to, width) => {
      context.lineWidth = width + grow;
      context.beginPath();
      context.moveTo(from[0], from[1]);
      context.lineTo(to[0], to[1]);
      context.stroke();
    },
    dot: (x, y, radius) => {
      context.beginPath();
      context.arc(x, y, radius + grow / 2, 0, TAU);
      context.fill();
    },
    curve: (points, width) => {
      context.lineWidth = width + grow;
      context.beginPath();
      context.moveTo(points[0] ?? 0, points[1] ?? 0);
      for (let i = 2; i < points.length; i += 4) {
        context.quadraticCurveTo(
          points[i] ?? 0,
          points[i + 1] ?? 0,
          points[i + 2] ?? 0,
          points[i + 3] ?? 0,
        );
      }
      context.stroke();
    },
  };
}

type MicrobePose = {
  shape: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  colours: readonly [fill: string, outline: string];
  wiggle: number;
};

export function drawMicrobe(context: CanvasRenderingContext2D, pose: MicrobePose) {
  const drawShape = SHAPES[pose.shape] ?? SHAPES[SHAPES.length - 1];
  context.save();
  context.translate(pose.x, pose.y);
  context.rotate(pose.angle);
  context.scale(pose.scale, pose.scale);
  context.lineCap = context.lineJoin = 'round';
  for (const outline of [true, false]) {
    const colour = outline ? pose.colours[1] : pose.colours[0];
    context.strokeStyle = context.fillStyle = colour;
    drawShape?.(penFor(context, outline ? OUTLINE_GROW : 0), pose.wiggle);
  }
  context.fillStyle = HIGHLIGHT;
  context.beginPath();
  context.arc(-1.5, -1.6, 1.3, 0, TAU);
  context.fill();
  context.restore();
}

export const shapeOfKind = (kind: number) => kind % SHAPES.length;

export function microbeColours(kind: number, mood: number): readonly [string, string] {
  const vivid = Math.pow(mood, 0.62);
  const family = kind < 0 ? undefined : palette.families[kind % palette.families.length];
  if (!family) return [hsl(palette.hue, 5, 74), hsl(palette.hue, 6, 46)];
  const [offset, saturationScale, lightness] = family;
  const saturation = lerp(26, 90, vivid) * saturationScale;
  return [
    hsl(palette.hue + offset, saturation, lightness),
    hsl(palette.hue + offset, saturation * 0.9, lightness * 0.42),
  ];
}

export function chipColour(kind: number): string {
  const family = kind < 0 ? undefined : palette.families[kind % palette.families.length];
  if (!family) return hsl(palette.hue, 6, 56);
  const [offset, saturationScale, lightness] = family;
  return hsl(palette.hue + offset, 62 * saturationScale, Math.min(58, lightness - 10));
}

const GLYPH_PIXELS = 66;

export function drawGlyph(canvas: HTMLCanvasElement, kind: number) {
  canvas.width = canvas.height = GLYPH_PIXELS;
  const context = canvas.getContext('2d');
  if (!context) return;
  context.setTransform(3, 0, 0, 3, 0, 0);
  drawMicrobe(context, {
    shape: kind < 0 ? 0 : shapeOfKind(kind),
    x: 11,
    y: 11,
    angle: -0.5,
    scale: 0.62,
    colours: microbeColours(kind, 1),
    wiggle: 1,
  });
}
