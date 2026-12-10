import { lerp } from '@fibermax/design-system/tokens';
import { videoFormat } from '../format';

export type Shot = { x: number; y: number; zoom: number };

const AIM = { x: videoFormat.width / 2, y: 780 };

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function shotBetween(from: Shot, to: Shot, amount: number): Shot {
  return {
    x: lerp(from.x, to.x, amount),
    y: lerp(from.y, to.y, amount),
    zoom: lerp(from.zoom, to.zoom, amount),
  };
}

export function stagePlace(shot: Shot) {
  const { width, height } = videoFormat;
  return {
    x: clamp(AIM.x - shot.x * shot.zoom, width - width * shot.zoom, 0),
    y: clamp(AIM.y - shot.y * shot.zoom, height - height * shot.zoom, 0),
  };
}

export function handheld(frame: number, amount: number) {
  const t = frame / 30;
  return {
    x: amount * (3.2 * Math.sin(t * 1.9) + 2.1 * Math.sin(t * 3.7 + 1.3)),
    y: amount * (2.8 * Math.sin(t * 2.3 + 0.6) + 1.9 * Math.sin(t * 4.3 + 2.2)),
    roll: amount * (0.14 * Math.sin(t * 1.3 + 0.9) + 0.07 * Math.sin(t * 2.9)),
  };
}
