import { Skia, TileMode } from '@shopify/react-native-skia';
import type { SkCanvas, SkPaint, SkPicture, SkRSXform, SkRect } from '@shopify/react-native-skia';
import { fraction, wobble } from './crowd.utils';
import { growth, haloAlpha, isAlive, settle } from './crowd-motion.utils';
import type { CrowdFrame, CrowdState } from './crowd-motion.utils';
import { crowdDrawScale, crowdSpriteSize } from './useCrowdSheet.hook';
import type { CrowdSheet } from './useCrowdSheet.hook';

function placeBug(state: CrowdState, index: number, frame: CrowdFrame, into: SkRSXform) {
  'worklet';
  settle(state, index, frame);
  const { grown, scale } = growth(state, index, frame);
  const phase = fraction(index, 9) * 100;
  const depth = 0.38 + fraction(index, 7) * 0.26;
  const angle =
    fraction(index, 8) * Math.PI * 2 + wobble(frame.t * 0.08 + phase, 3) * 1.2 + (1 - grown) * 3;
  const native = (0.4 + depth * 0.45) * frame.size * scale;
  const s = native / crowdDrawScale / 3;
  const cos = s * Math.cos(angle);
  const sin = s * Math.sin(angle);
  const half = crowdSpriteSize / 2;
  const x = state.x[index] ?? 0;
  const y = state.y[index] ?? 0;
  into.set(cos, sin, x - (cos * half - sin * half), y - (sin * half + cos * half));
}

function paintHalos(canvas: SkCanvas, paint: SkPaint, state: CrowdState, frame: CrowdFrame) {
  'worklet';
  state.mine.forEach((_, index) => {
    const alpha = haloAlpha(state, index, frame.t);
    if (!alpha) return;
    paint.setAlphaf(alpha);
    canvas.drawCircle(state.x[index] ?? 0, state.y[index] ?? 0, 10 * frame.size + 3, paint);
  });
  paint.setAlphaf(1);
}

export type CrowdGlow = {
  x: number;
  y: number;
  radius: number;
  inner: Float32Array;
  outer: Float32Array;
};

function paintGlows(canvas: SkCanvas, paint: SkPaint, glows: readonly CrowdGlow[], area: SkRect) {
  'worklet';
  for (const glow of glows) {
    paint.setShader(
      Skia.Shader.MakeRadialGradient(
        { x: glow.x, y: glow.y },
        glow.radius,
        [glow.inner, glow.outer],
        null,
        TileMode.Clamp,
      ),
    );
    canvas.drawRect(area, paint);
  }
  paint.setShader(null);
}

type CrowdArt = {
  width: number;
  height: number;
  glows: readonly CrowdGlow[];
  deep: string;
  xforms: SkRSXform[];
  sheet: CrowdSheet;
};

function xformAt(pool: SkRSXform[], at: number): SkRSXform {
  'worklet';
  const held = pool[at];
  if (held) return held;
  const made = Skia.RSXform(0, 0, 0, 0);
  pool.push(made);
  return made;
}

export function recordCrowd(crowd: CrowdState, scene: CrowdFrame, art: CrowdArt): SkPicture {
  'worklet';
  const area = Skia.XYWHRect(0, 0, art.width, art.height);
  const recorder = Skia.PictureRecorder();
  const canvas = recorder.beginRecording(area);
  const paint = Skia.Paint();
  paint.setAntiAlias(true);
  paintGlows(canvas, paint, art.glows, area);
  const halo = Skia.Paint();
  halo.setColor(Skia.Color(art.deep));
  halo.setAntiAlias(true);
  paintHalos(canvas, halo, crowd, scene);
  const srcs: SkRect[] = [];
  const dsts: SkRSXform[] = [];
  crowd.kind.forEach((kind, index) => {
    const rect = art.sheet.rects[kind + 1];
    if (!rect || !isAlive(crowd, index, scene.t)) return;
    const into = xformAt(art.xforms, dsts.length);
    placeBug(crowd, index, scene, into);
    srcs.push(rect);
    dsts.push(into);
  });
  if (art.sheet.image && srcs.length) canvas.drawAtlas(art.sheet.image, srcs, dsts, paint);
  return recorder.finishRecordingAsPicture();
}
