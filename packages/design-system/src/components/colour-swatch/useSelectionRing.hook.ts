import { useEffect } from 'react';
import { interpolate, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { springConfig, usePrefersReducedMotion } from '../../motion';

const HIDDEN_RING_SCALE = 0.8;

export function useSelectionRing(selected: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const shown = useSharedValue(selected ? 1 : 0);

  useEffect(() => {
    shown.set(withSpring(selected ? 1 : 0, springConfig('bouncy', { reduceMotion })));
  }, [shown, selected, reduceMotion]);

  return useAnimatedStyle(() => ({
    opacity: Math.min(1, shown.get()),
    transform: [{ scale: interpolate(shown.get(), [0, 1], [HIDDEN_RING_SCALE, 1]) }],
  }));
}
