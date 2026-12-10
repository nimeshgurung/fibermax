import type { PhoneEvent, Rect } from './phone-watch.utils';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const hasPhoto = (detail: unknown) =>
  isRecord(detail) && isRecord(detail.meal) && typeof detail.meal.pic === 'number';

function onPage(frame: Element, inner: DOMRect): Rect {
  const outer = frame.getBoundingClientRect();
  const scale =
    frame instanceof HTMLElement && frame.offsetWidth ? outer.width / frame.offsetWidth : 1;
  return {
    left: outer.left + inner.left * scale,
    top: outer.top + inner.top * scale,
    width: inner.width * scale,
    height: inner.height * scale,
  };
}

function cutout(win: Window): PhoneEvent | null {
  const sticker = win.document.getElementById('stk');
  const src = win.document.getElementById('stkimg')?.getAttribute('src');
  const frame = win.frameElement;
  if (!sticker || !src || !frame) return null;
  return { type: 'plate', src, from: onPage(frame, sticker.getBoundingClientRect()) };
}

export const plateFrom = (win: Window, detail: unknown) => (hasPhoto(detail) ? cutout(win) : null);
