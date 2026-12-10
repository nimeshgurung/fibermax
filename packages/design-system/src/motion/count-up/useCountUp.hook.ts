import { useEffect, useState } from 'react';
import { useAnimatedReaction, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { ApproachRateToken } from '../../tokens';
import { approachConfig } from '../config';

export function useCountUp(target: number, rate: ApproachRateToken = 'steady'): number {
  const shown = useSharedValue(target);
  const [display, setDisplay] = useState(() => Math.round(target));

  useEffect(() => {
    shown.set(withTiming(target, approachConfig(rate)));
  }, [shown, target, rate]);

  useAnimatedReaction(
    () => Math.round(shown.get()),
    (current, previous) => {
      if (current !== previous) scheduleOnRN(setDisplay, current);
    },
  );

  return display;
}
