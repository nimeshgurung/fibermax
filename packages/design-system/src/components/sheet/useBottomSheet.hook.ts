import { useCallback, useState } from 'react';
import { useNativeGesture } from 'react-native-gesture-handler';
import {
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import type Animated from 'react-native-reanimated';
import { sheetLocksScroll, useSheetDrag } from '../../interactions';
import { steppedDetent, toggledDetent } from './sheet.utils';
import type { DetentStep } from './sheet.utils';

type BottomSheetOptions = {
  snapPoints: readonly number[];
  initialIndex: number;
  onSnap?: (index: number) => void;
};

export function useBottomSheet({ snapPoints, initialIndex, onSnap }: BottomSheetOptions) {
  const [index, setIndex] = useState(initialIndex);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useSharedValue(0);
  const top = snapPoints[0] ?? 0;

  const settled = useCallback(
    (next: number) => {
      setIndex(next);
      onSnap?.(next);
    },
    [onSnap],
  );

  const sheet = useSheetDrag({ snapPoints, initialIndex, onSnap: settled, scrollOffset });
  const scrollGesture = useNativeGesture({ simultaneousWith: sheet.gesture });

  const scrollHandler = useAnimatedScrollHandler((event) => {
    if (sheetLocksScroll(sheet.position.get(), top)) {
      scrollTo(scrollRef, 0, 0, false);
      scrollOffset.set(0);
      return;
    }
    scrollOffset.set(event.contentOffset.y);
  });

  const snapTo = (next: number) => {
    sheet.snapTo(next);
    settled(next);
  };

  return {
    index: Math.min(index, snapPoints.length - 1),
    sheetGesture: sheet.gesture,
    sheetStyle: sheet.animatedStyle,
    scrollGesture,
    scrollRef,
    scrollHandler,
    toggle: () => {
      snapTo(toggledDetent(index, snapPoints.length));
    },
    step: (direction: DetentStep) => {
      snapTo(steppedDetent(index, direction, snapPoints.length));
    },
  };
}
