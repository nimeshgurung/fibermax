import { dismissDragPhysics } from './dismiss-drag.constants';
import type { DismissDragPhysics } from './dismiss-drag.constants';

function clamp(value: number, min: number, max: number): number {
  'worklet';
  return Math.min(max, Math.max(min, value));
}

export function rubberBandDismiss(
  offset: number,
  physics: DismissDragPhysics = dismissDragPhysics,
): number {
  'worklet';
  if (offset >= 0) return offset;
  return -physics.upwardStretch * (1 - Math.exp(offset / physics.upwardStretchFalloff));
}

export function shouldDismiss(
  offset: number,
  velocity: number,
  physics: DismissDragPhysics = dismissDragPhysics,
): boolean {
  'worklet';
  if (velocity > physics.dismissVelocity) return true;
  return offset > physics.dismissDistance && velocity > physics.keepOpenVelocity;
}

export function dismissReleaseVelocity(
  dismissing: boolean,
  velocity: number,
  physics: DismissDragPhysics = dismissDragPhysics,
): number {
  'worklet';
  return dismissing
    ? clamp(velocity, 0, physics.maxCloseVelocity)
    : clamp(velocity, -physics.maxReturnVelocity, physics.maxReturnVelocity);
}

export function closedOffset(
  sheetHeight: number,
  physics: DismissDragPhysics = dismissDragPhysics,
): number {
  'worklet';
  return sheetHeight + physics.offscreenMargin;
}

export function backdropVisibility(offset: number, sheetHeight: number): number {
  'worklet';
  if (sheetHeight <= 0) return 0;
  return clamp(1 - offset / sheetHeight, 0, 1);
}
