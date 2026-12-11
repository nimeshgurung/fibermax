import { cubicOut } from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import { Easing, useAnimatedReaction, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { useScene } from './scene.context';
import { lerp } from './tween.utils';

export function useTweenNumber(target: number, ms: number, digits = 0): number {
  const { still } = useScene();
  const [shown, setShown] = useState(target);
  const from = useSharedValue(target);
  const to = useSharedValue(target);
  const driver = useSharedValue(1);
  const lastRef = useRef(target);

  useEffect(() => {
    if (target === lastRef.current) return;
    lastRef.current = target;
    if (still) return;
    from.set(lerp(from.get(), to.get(), cubicOut(driver.get())));
    to.set(target);
    driver.set(0);
    driver.set(withTiming(1, { duration: ms, easing: Easing.linear }));
  }, [driver, from, ms, still, target, to]);

  useAnimatedReaction(
    () => {
      const unit = 10 ** digits;
      return Math.round(lerp(from.get(), to.get(), cubicOut(driver.get())) * unit) / unit;
    },
    (current, previous) => {
      if (current !== previous) scheduleOnRN(setShown, current);
    },
  );

  return still ? target : shown;
}
