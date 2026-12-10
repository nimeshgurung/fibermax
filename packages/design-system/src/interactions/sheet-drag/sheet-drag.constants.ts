export const sheetDragPhysics = {
  dragSlop: 6,
  flingVelocity: 500,
  maxReleaseVelocity: 2600,
  overshootResistance: 0.25,
  restStretch: 36,
  restStretchFalloff: 120,
  scrollRestTolerance: 1,
} as const;

export type SheetDragPhysics = typeof sheetDragPhysics;
