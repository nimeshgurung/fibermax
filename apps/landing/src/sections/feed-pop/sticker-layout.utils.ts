export type Box = { left: number; top: number; width: number; height: number };

type Area = { width: number; height: number };

const GAP = 18;
const STEP = 12;
const EDGE = 14;

export function turnedBox(box: Box, degrees: number): Box {
  const angle = (Math.abs(degrees) * Math.PI) / 180;
  const width = box.width * Math.cos(angle) + box.height * Math.sin(angle);
  const height = box.width * Math.sin(angle) + box.height * Math.cos(angle);
  return {
    left: box.left - (width - box.width) / 2,
    top: box.top - (height - box.height) / 2,
    width,
    height,
  };
}

export const overlaps = (a: Box, b: Box) =>
  a.left < b.left + b.width + GAP &&
  b.left < a.left + a.width + GAP &&
  a.top < b.top + b.height + GAP &&
  b.top < a.top + a.height + GAP;

const inside = (box: Box, area: Area) =>
  box.left >= EDGE &&
  box.top >= EDGE &&
  box.left + box.width <= area.width - EDGE &&
  box.top + box.height <= area.height - EDGE;

function slots(want: Box, area: Area): Box[] {
  const found: Box[] = [];
  for (let top = EDGE; top + want.height <= area.height - EDGE; top += STEP) {
    for (let left = EDGE; left + want.width <= area.width - EDGE; left += STEP) {
      found.push({ ...want, left, top });
    }
  }
  return found;
}

const distance = (a: Box, b: Box) => Math.hypot(a.left - b.left, a.top - b.top);

export function freeSpot(want: Box, blocked: readonly Box[], area: Area): Box | null {
  const free = (box: Box) => !blocked.some((other) => overlaps(box, other));
  if (inside(want, area) && free(want)) return want;
  return slots(want, area)
    .filter(free)
    .reduce<Box | null>(
      (best, box) => (best && distance(best, want) <= distance(box, want) ? best : box),
      null,
    );
}
