import { timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import type { EasingToken } from '@fibermax/design-system';
import { useCallback } from 'react';
import { Extrapolation, interpolate, useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

export function keyframeValue(
  progress: SharedValue<number>,
  offsets: readonly number[],
  values: readonly number[],
): number {
  'worklet';
  return interpolate(progress.get(), offsets, values, Extrapolation.EXTEND);
}

export function useKeyframes(length: number, easing: EasingToken) {
  const reduceMotion = usePrefersReducedMotion();
  const progress = useSharedValue(1);
  const play = useCallback(() => {
    if (reduceMotion) return;
    progress.set(0);
    progress.set(withTiming(1, timingConfig(length, { easing })));
  }, [easing, length, progress, reduceMotion]);
  return { progress, play };
}
