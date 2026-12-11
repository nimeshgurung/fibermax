import { useEffect, useLayoutEffect, useRef } from 'react';
import { freeSpot, turnedBox } from './sticker-layout.utils';
import type { Box } from './sticker-layout.utils';

const STICKERS = '.fp-decal, .fp-food li, .fp-plate';
const SOLID = '.fp-hero, .fp-top > *, .fp-cta, .ch-panel';
const DESKTOP = '(min-width: 960px)';
const WIGGLE = 3;

type Spots = WeakMap<Element, Box>;

const boxOf = (rect: DOMRect, dx = 0, dy = 0): Box => ({
  left: rect.left + dx,
  top: rect.top + dy,
  width: rect.width,
  height: rect.height,
});

function phoneBox() {
  const frame = document.querySelector('iframe');
  const device = frame?.contentDocument?.querySelector('.device');
  if (!frame || !device) return null;
  const outer = frame.getBoundingClientRect();
  return boxOf(device.getBoundingClientRect(), outer.left, outer.top);
}

const pixels = (element: HTMLElement, name: string) =>
  parseFloat(element.style.getPropertyValue(name)) || 0;

const dragged = (box: Box, element: HTMLElement): Box => ({
  ...box,
  left: box.left + pixels(element, '--dx'),
  top: box.top + pixels(element, '--dy'),
});

function wanted(element: HTMLElement) {
  delete element.dataset.spot;
  const style = getComputedStyle(element);
  const turn = Math.abs(parseFloat(style.getPropertyValue('--turn')) || 0) + WIGGLE;
  const left = parseFloat(style.left);
  const top = parseFloat(style.top);
  return {
    left,
    top,
    box: turnedBox({ left, top, width: element.offsetWidth, height: element.offsetHeight }, turn),
  };
}

function place(element: HTMLElement, blocked: readonly Box[]) {
  const want = wanted(element);
  const spot = freeSpot(want.box, blocked, { width: innerWidth, height: innerHeight });
  element.dataset.spot = spot ? 'set' : 'none';
  if (!spot) return null;
  element.style.setProperty('--px', `${String(want.left + spot.left - want.box.left)}px`);
  element.style.setProperty('--py', `${String(want.top + spot.top - want.box.top)}px`);
  return spot;
}

function blockedBoxes(stickers: readonly HTMLElement[], spots: Spots, phone: Box) {
  const solid = [...document.querySelectorAll(SOLID)].map((node) =>
    boxOf(node.getBoundingClientRect()),
  );
  const placed = stickers.flatMap((element) => {
    const box = spots.get(element);
    return box ? [dragged(box, element)] : [];
  });
  return [phone, ...solid, ...placed];
}

function placeNew(stickers: readonly HTMLElement[], spots: Spots, blocked: Box[]) {
  for (const element of stickers.filter((sticker) => !spots.has(sticker))) {
    const spot = place(element, blocked);
    if (!spot) continue;
    spots.set(element, spot);
    blocked.push(spot);
  }
}

function layout(spots: Spots) {
  const phone = phoneBox();
  if (!phone || !matchMedia(DESKTOP).matches) return;
  const stickers = [...document.querySelectorAll<HTMLElement>(STICKERS)];
  placeNew(stickers, spots, blockedBoxes(stickers, spots, phone));
}

const FLIGHT = { duration: 1000, easing: 'cubic-bezier(0.3, 1.2, 0.4, 1)' };

function flyIn(plate: HTMLElement) {
  const [left = 0, top = 0, width = 0] = (plate.dataset.from ?? '').split(',').map(Number);
  delete plate.dataset.from;
  const end = plate.getBoundingClientRect();
  if (!end.width || !width) return;
  const dx = left + width / 2 - (end.left + end.width / 2);
  const dy = top + width / 2 - (end.top + end.height / 2);
  plate.animate(
    [
      { translate: `${String(dx)}px ${String(dy)}px`, scale: String(width / end.width) },
      { translate: '0px 0px', scale: '1' },
    ],
    FLIGHT,
  );
}

function flyPlates() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll<HTMLElement>('.fp-plate[data-from]').forEach(flyIn);
}

function forget() {
  for (const element of document.querySelectorAll<HTMLElement>(STICKERS)) {
    element.style.removeProperty('--px');
    element.style.removeProperty('--py');
    delete element.dataset.spot;
  }
}

export function useStickerLayout() {
  const spotsRef = useRef<Spots>(new WeakMap());

  useLayoutEffect(() => {
    layout(spotsRef.current);
    flyPlates();
  });

  useEffect(() => {
    let frame = 0;
    const redo = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        spotsRef.current = new WeakMap();
        forget();
        layout(spotsRef.current);
      });
    };
    addEventListener('resize', redo);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', redo);
    };
  }, []);
}
