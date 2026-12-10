import { useCallback, useEffect } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import { cancelAnimation, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { withSheetSpring } from '../../motion/frame-physics';
import { sheetDragPhysics } from './sheet-drag.constants';
import {
  nearestSnapIndex,
  resolveSnapIndex,
  rubberBandSheet,
  scrollHoldsSheet,
  sheetReleaseVelocity,
} from './sheet-drag.utils';

type SheetDragOptions = {
  snapPoints: readonly number[];
  initialIndex?: number;
  onSnap?: (index: number) => void;
  scrollOffset?: SharedValue<number>;
  position?: SharedValue<number>;
};

const SNAP_KEY_SEPARATOR = ',';

export function useSheetDrag({
  snapPoints,
  initialIndex = 0,
  onSnap,
  scrollOffset,
  position: sharedPosition,
}: SheetDragOptions) {
  const ownPosition = useSharedValue(snapPoints[initialIndex] ?? 0);
  const position = sharedPosition ?? ownPosition;
  const points = useSharedValue<readonly number[]>(snapPoints);
  const dragStart = useSharedValue(0);
  const restingScroll = useSharedValue(0);
  const scroll = scrollOffset ?? restingScroll;
  const snapKey = snapPoints.join(SNAP_KEY_SEPARATOR);

  const settle = useCallback(
    (index: number, velocity?: number) => {
      'worklet';
      const target = points.get()[index];
      if (target === undefined) return;
      position.set(withSheetSpring(target, velocity));
    },
    [points, position],
  );

  useEffect(() => {
    const nextPoints = snapKey.split(SNAP_KEY_SEPARATOR).map(Number);
    points.set(nextPoints);
    settle(nearestSnapIndex(position.get(), nextPoints));
  }, [points, position, settle, snapKey]);

  const gesture = usePanGesture({
    activeOffsetY: [-sheetDragPhysics.dragSlop, sheetDragPhysics.dragSlop],
    onActivate: (event) => {
      cancelAnimation(position);
      dragStart.set(position.get() - event.translationY);
    },
    onUpdate: (event) => {
      if (scrollHoldsSheet(scroll.get())) {
        dragStart.set(position.get() - event.translationY);
        return;
      }
      const current = points.get();
      const top = current[0] ?? 0;
      const bottom = current[current.length - 1] ?? top;
      position.set(rubberBandSheet(dragStart.get() + event.translationY, top, bottom));
    },
    onDeactivate: (event) => {
      const current = points.get();
      const bottom = current[current.length - 1] ?? 0;
      const velocity = scrollHoldsSheet(scroll.get()) ? 0 : event.velocityY;
      const index = resolveSnapIndex(position.get(), velocity, current);
      settle(index, sheetReleaseVelocity(position.get(), velocity, bottom));
      if (onSnap) scheduleOnRN(onSnap, index);
    },
  });

  const snapTo = useCallback(
    (index: number) => {
      settle(index);
    },
    [settle],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: position.get() }],
  }));

  return { gesture, position, animatedStyle, snapTo };
}
