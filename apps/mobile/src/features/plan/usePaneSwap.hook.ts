import { nextFrame, timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { paneSwap } from './plan.motion';

const RESTING = 2;

export function usePaneSwap<Pane extends string>(order: readonly Pane[], first: Pane) {
  const reduceMotion = usePrefersReducedMotion();
  const [shown, setShown] = useState(first);
  const [chosen, setChosen] = useState(first);
  const phase = useSharedValue(RESTING);
  const direction = useSharedValue(1);
  const settledRef = useRef(first);
  useLayoutEffect(() => {
    if (shown === settledRef.current) return undefined;
    settledRef.current = shown;
    if (reduceMotion) return undefined;
    const into = timingConfig(paneSwap.in.length, { easing: paneSwap.in.easing });
    return nextFrame(() => {
      phase.set(withTiming(RESTING, into));
    });
  }, [phase, reduceMotion, shown]);
  const choose = useCallback(
    (next: Pane) => {
      if (next === chosen) return;
      setChosen(next);
      if (reduceMotion) {
        setShown(next);
        return;
      }
      direction.set(order.indexOf(next) > order.indexOf(chosen) ? 1 : -1);
      const out = timingConfig(paneSwap.out.length, { easing: paneSwap.out.easing });
      nextFrame(() => {
        phase.set(0);
        phase.set(
          withTiming(1, out, (done) => {
            if (done) scheduleOnRN(setShown, next);
          }),
        );
      });
    },
    [chosen, direction, order, phase, reduceMotion],
  );
  const style = useAnimatedStyle(() => {
    const p = phase.get();
    const leaving = p < 1;
    const opacity = leaving ? 1 - p : p - 1;
    const shift = leaving ? -paneSwap.outShift * p : paneSwap.inShift * (RESTING - p);
    return { opacity, transform: [{ translateX: shift * direction.get() }] };
  });
  return { shown, chosen, choose, style };
}
