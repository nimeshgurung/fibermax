import { radius, space } from '../../tokens';

export type PopoverAnchor = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type PopoverSide = 'above' | 'below';

type Area = {
  width: number;
  height: number;
  safeTop: number;
  safeBottom: number;
};

export type PopoverPlacement = {
  side: PopoverSide;
  top: number;
  left: number;
  width: number;
  arrowX: number;
};

export const popoverGeometry = {
  edgeInset: space.md,
  maxWidth: 420,
  arrowSize: space.lg,
  arrowCornerInset: radius.xl,
  gap: space.sm + space.xxs,
} as const;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function chooseSide(
  anchor: PopoverAnchor,
  needed: number,
  area: Area,
  preferred: PopoverSide,
): PopoverSide {
  const above = anchor.y - area.safeTop;
  const below = area.height - area.safeBottom - (anchor.y + anchor.height);
  if (preferred === 'above') return above >= needed || above >= below ? 'above' : 'below';
  return below >= needed || below >= above ? 'below' : 'above';
}

export function popoverPlacement(
  anchor: PopoverAnchor,
  bubbleHeight: number,
  area: Area,
  preferred: PopoverSide = 'above',
): PopoverPlacement {
  const { edgeInset, maxWidth, gap, arrowCornerInset } = popoverGeometry;
  const width = Math.min(area.width - edgeInset * 2, maxWidth);
  const centre = anchor.x + anchor.width / 2;
  const left = clamp(centre - width / 2, edgeInset, area.width - edgeInset - width);
  const side = chooseSide(anchor, bubbleHeight + gap, area, preferred);
  const top = side === 'above' ? anchor.y - gap - bubbleHeight : anchor.y + anchor.height + gap;
  const arrowX = clamp(centre - left, arrowCornerInset, width - arrowCornerInset);
  return { side, top, left, width, arrowX };
}
