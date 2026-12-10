import { useCallback, useEffect } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { spring } from '../../tokens';
import { sheetDragPhysics } from './sheet-drag.constants';
import {
  nearestSnapIndex,
  resolveSnapIndex,
  rubberBandSheet,
  sheetReleaseVelocity,
} from './sheet-drag.utils';

type SheetDragOptions = {
  snapPoints: readonly number[];
  initialIndex?: number;
  onSnap?: (index: number) => void;
};

const SNAP_KEY_SEPARATOR = ',';

export function useSheetDrag({ snapPoints, initialIndex = 0, onSnap }: SheetDragOptions) {
  const position = useSharedValue(snapPoints[initialIndex] ?? 0);
  const points = useSharedValue<readonly number[]>(snapPoints);
  const dragStart = useSharedValue(0);
  const snapKey = snapPoints.join(SNAP_KEY_SEPARATOR);

  const settle = useCallback(
    (index: number, velocity: number) => {
      'worklet';
      const target = points.get()[index];
      if (target === undefined) return;
      position.set(withSpring(target, { ...spring.sheet, velocity }));
    },
    [points, position],
  );

  useEffect(() => {
    const nextPoints = snapKey.split(SNAP_KEY_SEPARATOR).map(Number);
    points.set(nextPoints);
    settle(nearestSnapIndex(position.get(), nextPoints), 0);
  }, [points, position, settle, snapKey]);

  const gesture = usePanGesture({
    activeOffsetY: [-sheetDragPhysics.dragSlop, sheetDragPhysics.dragSlop],
    onActivate: (event) => {
      cancelAnimation(position);
      dragStart.set(position.get() - event.translationY);
    },
    onUpdate: (event) => {
      const current = points.get();
      const top = current[0] ?? 0;
      const bottom = current[current.length - 1] ?? top;
      position.set(rubberBandSheet(dragStart.get() + event.translationY, top, bottom));
    },
    onDeactivate: (event) => {
      const current = points.get();
      const bottom = current[current.length - 1] ?? 0;
      const index = resolveSnapIndex(position.get(), event.velocityY, current);
      settle(index, sheetReleaseVelocity(position.get(), event.velocityY, bottom));
      if (onSnap) scheduleOnRN(onSnap, index);
    },
  });

  const snapTo = useCallback(
    (index: number) => {
      settle(index, 0);
    },
    [settle],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: position.get() }],
  }));

  return { gesture, position, animatedStyle, snapTo };
}
