import { sheetDragPhysics } from './sheet-drag.constants';
import type { SheetDragPhysics } from './sheet-drag.constants';

export function rubberBandSheet(
  position: number,
  top: number,
  bottom: number,
  physics?: SheetDragPhysics,
): number {
  'worklet';
  physics ??= sheetDragPhysics;
  if (position < top) return top - (top - position) * physics.overshootResistance;
  if (position <= bottom) return position;
  const stretch = 1 - Math.exp((bottom - position) / physics.restStretchFalloff);
  return bottom + physics.restStretch * stretch;
}

export function nearestSnapIndex(position: number, snapPoints: readonly number[]): number {
  'worklet';
  let nearest = 0;
  let nearestDistance = Infinity;
  snapPoints.forEach((point, index) => {
    const distance = Math.abs(point - position);
    if (distance < nearestDistance) {
      nearest = index;
      nearestDistance = distance;
    }
  });
  return nearest;
}

function nextSnapIndexBelow(position: number, snapPoints: readonly number[]): number {
  'worklet';
  const index = snapPoints.findIndex((point) => point > position);
  return index === -1 ? snapPoints.length - 1 : index;
}

function nextSnapIndexAbove(position: number, snapPoints: readonly number[]): number {
  'worklet';
  let above = 0;
  snapPoints.forEach((point, index) => {
    if (point < position) above = index;
  });
  return above;
}

export function resolveSnapIndex(
  position: number,
  velocity: number,
  snapPoints: readonly number[],
  flingVelocity?: number,
): number {
  'worklet';
  flingVelocity ??= sheetDragPhysics.flingVelocity;
  if (Math.abs(velocity) <= flingVelocity) return nearestSnapIndex(position, snapPoints);
  return velocity > 0
    ? nextSnapIndexBelow(position, snapPoints)
    : nextSnapIndexAbove(position, snapPoints);
}

export function sheetReleaseVelocity(
  position: number,
  velocity: number,
  bottom: number,
  maxVelocity?: number,
): number {
  'worklet';
  maxVelocity ??= sheetDragPhysics.maxReleaseVelocity;
  if (position > bottom) return 0;
  return Math.min(maxVelocity, Math.max(-maxVelocity, velocity));
}

export function scrollHoldsSheet(scrollOffset: number, physics?: SheetDragPhysics): boolean {
  'worklet';
  physics ??= sheetDragPhysics;
  return scrollOffset > physics.scrollRestTolerance;
}

export function sheetLocksScroll(
  position: number,
  top: number,
  physics?: SheetDragPhysics,
): boolean {
  'worklet';
  physics ??= sheetDragPhysics;
  return position > top + physics.scrollRestTolerance;
}
