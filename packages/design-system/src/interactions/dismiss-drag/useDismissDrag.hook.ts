import { useCallback } from 'react';
import { usePanGesture } from 'react-native-gesture-handler';
import {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { withFrameSpring } from '../../motion';
import type { FrameSpringConfig } from '../../motion';
import { spring } from '../../tokens';
import { dismissDragPhysics } from './dismiss-drag.constants';
import {
  backdropVisibility,
  closedOffset,
  dismissReleaseVelocity,
  rubberBandDismiss,
  shouldDismiss,
} from './dismiss-drag.utils';

type SteppedDismiss = {
  startOffset: number;
  closeOffset: number;
  open: FrameSpringConfig;
  close: FrameSpringConfig;
};

type DismissDragOptions = {
  sheetHeight: number;
  onDismiss: () => void;
  stepped?: SteppedDismiss;
};

export function useDismissDrag({ sheetHeight, onDismiss, stepped }: DismissDragOptions) {
  const offset = useSharedValue(stepped?.startOffset ?? closedOffset(sheetHeight));
  const dragStart = useSharedValue(0);

  const open = useCallback(
    (velocity: number) => {
      'worklet';
      offset.set(
        stepped
          ? withFrameSpring(0, { ...stepped.open, velocity })
          : withSpring(0, { ...spring.sheetOpen, velocity }),
      );
    },
    [offset, stepped],
  );

  const close = useCallback(
    (velocity: number) => {
      'worklet';
      const done = (finished?: boolean) => {
        'worklet';
        if (finished) scheduleOnRN(onDismiss);
      };
      offset.set(
        stepped
          ? withFrameSpring(stepped.closeOffset, { ...stepped.close, velocity }, done)
          : withSpring(closedOffset(sheetHeight), { ...spring.sheetClose, velocity }, done),
      );
    },
    [offset, onDismiss, sheetHeight, stepped],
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
