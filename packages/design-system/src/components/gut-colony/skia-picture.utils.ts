import { PaintStyle, Skia, StrokeCap, StrokeJoin } from '@shopify/react-native-skia';
import type { SkPicture } from '@shopify/react-native-skia';
import type { MicrobePens } from './microbe-shapes.utils';

export function emptyPicture(width: number, height: number): SkPicture {
  const recorder = Skia.PictureRecorder();
  recorder.beginRecording(Skia.XYWHRect(0, 0, width, height));
  return recorder.finishRecordingAsPicture();
}

export function microbePens(): MicrobePens {
  'worklet';
  const stroke = Skia.Paint();
  stroke.setAntiAlias(true);
  stroke.setStyle(PaintStyle.Stroke);
  stroke.setStrokeCap(StrokeCap.Round);
  stroke.setStrokeJoin(StrokeJoin.Round);
  const fill = Skia.Paint();
  fill.setAntiAlias(true);
  return { stroke, fill };
}
