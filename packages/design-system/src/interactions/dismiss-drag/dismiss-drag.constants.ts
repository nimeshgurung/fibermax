export const dismissDragPhysics = {
  dragSlop: 6,
  dismissVelocity: 650,
  dismissDistance: 180,
  keepOpenVelocity: -300,
  upwardStretch: 18,
  upwardStretchFalloff: 60,
  maxCloseVelocity: 3200,
  maxReturnVelocity: 2000,
  offscreenMargin: 40,
} as const;

export type DismissDragPhysics = typeof dismissDragPhysics;
