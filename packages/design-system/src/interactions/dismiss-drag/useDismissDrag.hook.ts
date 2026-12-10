import { useCallback } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { spring } from '../../tokens';
import { dismissDragPhysics } from './dismiss-drag.constants';
import {
  backdropVisibility,
  closedOffset,
  dismissReleaseVelocity,
  rubberBandDismiss,
  shouldDismiss,
} from './dismiss-drag.utils';

type DismissDragOptions = {
  sheetHeight: number;
  onDismiss: () => void;
};

export function useDismissDrag({ sheetHeight, onDismiss }: DismissDragOptions) {
  const offset = useSharedValue(closedOffset(sheetHeight));
  const dragStart = useSharedValue(0);

  const open = useCallback(
    (velocity: number) => {
      'worklet';
      offset.set(withSpring(0, { ...spring.sheetOpen, velocity }));
    },
    [offset],
  );

  const close = useCallback(
    (velocity: number) => {
      'worklet';
      const target = closedOffset(sheetHeight);
      offset.set(
        withSpring(target, { ...spring.sheetClose, velocity }, (finished) => {
          if (finished) scheduleOnRN(onDismiss);
        }),
      );
    },
    [offset, onDismiss, sheetHeight],
  );

  const gesture = usePanGesture({
    activeOffsetY: [-dismissDragPhysics.dragSlop, dismissDragPhysics.dragSlop],
    onActivate: (event) => {
      cancelAnimation(offset);
      dragStart.set(offset.get() - event.translationY);
    },
    onUpdate: (event) => {
      offset.set(rubberBandDismiss(dragStart.get() + event.translationY));
    },
    onDeactivate: (event) => {
      const dismissing = shouldDismiss(offset.get(), event.velocityY);
      const velocity = dismissReleaseVelocity(dismissing, event.velocityY);
      if (dismissing) close(velocity);
      else open(velocity);
    },
  });

  const present = useCallback(() => {
    open(0);
  }, [open]);

  const dismiss = useCallback(() => {
    close(0);
  }, [close]);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.get() }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropVisibility(offset.get(), sheetHeight),
  }));

  return { gesture, sheetStyle, backdropStyle, present, dismiss };
}
