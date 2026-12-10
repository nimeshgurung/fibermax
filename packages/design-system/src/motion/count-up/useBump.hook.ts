import { useCallback } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { duration } from '../../tokens';
import { timingConfig } from '../config';
import { usePrefersReducedMotion } from '../reduced-motion';

const PEAK_AT = 0.35;
const NUMBER_BUMP = 1.22;

export function useBump(peak: number = NUMBER_BUMP) {
  const reduceMotion = usePrefersReducedMotion();
  const scale = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  const bump = useCallback(() => {
    if (reduceMotion) return;
    const total = duration.emphasized;
    scale.set(
      withSequence(
        withTiming(peak, timingConfig(total * PEAK_AT, { easing: 'pop' })),
        withTiming(1, timingConfig(total * (1 - PEAK_AT), { easing: 'pop' })),
      ),
    );
  }, [peak, reduceMotion, scale]);

  return { style, bump };
}
