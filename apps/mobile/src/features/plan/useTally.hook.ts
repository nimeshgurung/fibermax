import {
  keyframeValue,
  timingConfig,
  useKeyframes,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { numberSettle } from './plan.motion';

export function useTally(target: number, delay = 0) {
  const reduceMotion = usePrefersReducedMotion();
  const value = useSharedValue(target);
  const [shown, setShown] = useState(target);
  const previousRef = useRef(target);
  const bump = useKeyframes();

  useEffect(() => {
    if (previousRef.current === target) return;
    previousRef.current = target;
    if (reduceMotion) {
      value.set(target);
      return;
    }
    const { length, easing } = numberSettle.count;
    value.set(
      withDelay(
        delay,
        withTiming(target, timingConfig(length, { easing }), (done) => {
          if (done) scheduleOnRN(bump.play, numberSettle.bump);
        }),
      ),
    );
  }, [bump.play, delay, reduceMotion, target, value]);

  useAnimatedReaction(
    () => Math.round(value.get()),
    (now, before) => {
      if (now !== before) scheduleOnRN(setShown, now);
    },
  );

  const style = useAnimatedStyle(() => ({
    transform: [
      {
        scale: keyframeValue(
          bump.progress.get(),
          numberSettle.scale.offsets,
          numberSettle.scale.values,
        ),
      },
    ],
  }));
  return { shown: reduceMotion ? target : shown, style };
}
