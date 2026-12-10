import { Skia } from '@shopify/react-native-skia';
import type { SkCanvas, SkPaint } from '@shopify/react-native-skia';
import { microbeLook } from './gut-colony.constants';
import type { ColonyRgb } from './gut-colony.types';
import { microbeHighlight, microbeStrokes } from './microbe-strokes.utils';
import type { MicrobeStroke } from './microbe-strokes.utils';

export type MicrobePens = { stroke: SkPaint; fill: SkPaint };

type MicrobePose = {
  shape: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  wiggle: number;
  alpha: number;
};

const RADIANS_TO_DEGREES = 180 / Math.PI;

function paintStroke(canvas: SkCanvas, pens: MicrobePens, stroke: MicrobeStroke, grow: number) {
  'worklet';
  if (stroke.kind === 'dot') {
    canvas.drawCircle(stroke.x, stroke.y, stroke.radius + grow / 2, pens.fill);
    return;
  }
  pens.stroke.setStrokeWidth(stroke.width + grow);
  const [x1 = 0, y1 = 0, x2 = 0, y2 = 0] = stroke.points;
  if (stroke.kind === 'line') {
    canvas.drawLine(x1, y1, x2, y2, pens.stroke);
    return;
  }
  const builder = Skia.PathBuilder.Make().moveTo(x1, y1);
  for (let index = 2; index + 3 < stroke.points.length; index += 4) {
    builder.quadTo(
      stroke.points[index] ?? 0,
      stroke.points[index + 1] ?? 0,
      stroke.points[index + 2] ?? 0,
      stroke.points[index + 3] ?? 0,
    );
  }
  canvas.drawPath(builder.detach(), pens.stroke);
}

function setPenColour(pens: MicrobePens, rgb: ColonyRgb, alpha: number) {
  'worklet';
  const colour = Float32Array.of(rgb[0], rgb[1], rgb[2], alpha);
  pens.stroke.setColor(colour);
  pens.fill.setColor(colour);
}

export function drawMicrobe(
  canvas: SkCanvas,
  pens: MicrobePens,
  pose: MicrobePose,
  colours: { fill: ColonyRgb; line: ColonyRgb },
) {
  'worklet';
  const strokes = microbeStrokes(pose.shape, pose.wiggle);
  canvas.save();
  canvas.translate(pose.x, pose.y);
  canvas.rotate(pose.angle * RADIANS_TO_DEGREES, 0, 0);
  canvas.scale(pose.scale, pose.scale);
  setPenColour(pens, colours.line, pose.alpha);
  for (const stroke of strokes) paintStroke(canvas, pens, stroke, microbeLook.outlineGrowth);
  setPenColour(pens, colours.fill, pose.alpha);
  for (const stroke of strokes) paintStroke(canvas, pens, stroke, 0);
  setPenColour(pens, [1, 1, 1], microbeLook.highlightAlpha * pose.alpha);
  canvas.drawCircle(microbeHighlight.x, microbeHighlight.y, microbeHighlight.radius, pens.fill);
  canvas.restore();
}
