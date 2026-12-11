import { clamp01 } from '@fibermax/design-system';
import { sceneMeasure, sceneStops } from './today-scene.constants';

type SceneLayout = {
  linear: number;
  eased: number;
  tucked: number;
  calendar: number;
  mascot: { x: number; y: number; size: number };
  buttons: { y: number; scale: number; speakX: number; photoX: number };
};

function mixed(from: number, to: number, amount: number): number {
  'worklet';
  return from + (to - from) * amount;
}

export function sceneLayout(
  sheetTop: number,
  width: number,
  month?: number,
  monthRows?: number,
): SceneLayout {
  'worklet';
  const { full, peek, tuck } = sceneStops;
  const m = sceneMeasure;
  const linear = clamp01((peek - sheetTop) / (peek - full));
  const eased = linear * linear * (3 - 2 * linear);
  const tucked = clamp01((sheetTop - peek) / (tuck - peek));
  const rows = monthRows ?? m.monthRows;
  const calendar = (m.calendar + m.monthRow * (rows - 1) * (month ?? 0)) * (1 - tucked);
  const size = mixed(m.mascot, m.cornerMascot, eased);
  const rightShift = width - m.designWidth;
  return {
    linear,
    eased,
    tucked,
    calendar,
    mascot: {
      x: mixed(width / 2 - m.mascot / 2, m.cornerLeft, eased),
      y: mixed(sheetTop - m.mascot + m.feet, sheetTop + m.cornerDrop + calendar, eased),
      size,
    },
    buttons: {
      y: mixed(sheetTop - m.buttonRise, sheetTop + m.buttonCornerDrop + calendar, eased),
      scale: mixed(1, m.cornerButtonScale, eased),
      speakX: mixed(m.speakLeft, m.speakCornerLeft + rightShift, eased),
      photoX: mixed(m.photoLeft + rightShift, m.photoCornerLeft + rightShift, eased),
    },
  };
}

export function mascotPoint(sheetTop: number, width: number, share: number) {
  'worklet';
  const { mascot } = sceneLayout(sheetTop, width);
  return { x: mascot.x + mascot.size * 0.5, y: mascot.y + mascot.size * share };
}

export function easeInOutQuad(t: number): number {
  'worklet';
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}
