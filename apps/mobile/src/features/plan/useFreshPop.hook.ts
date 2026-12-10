import { keyframeValue, useKeyframes } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useAnimatedStyle } from 'react-native-reanimated';
import { rungPop } from './plan.motion';

export function useFreshPop(fresh: boolean, delay: number, restUntilStart = false) {
  const pop = useKeyframes(fresh && !restUntilStart ? 0 : 1);
  const { play } = pop;
  useEffect(() => {
    if (!fresh) return undefined;
    if (!restUntilStart) {
      play({ ...rungPop.play, delay });
      return undefined;
    }
    const timer = setTimeout(() => {
      play(rungPop.play);
    }, delay);
    return () => {
      clearTimeout(timer);
    };
  }, [delay, fresh, play, restUntilStart]);
  return useAnimatedStyle(() => {
    const t = pop.progress.get();
    return {
      opacity: keyframeValue(t, rungPop.opacity.offsets, rungPop.opacity.values),
      transform: [{ scale: keyframeValue(t, rungPop.scale.offsets, rungPop.scale.values) }],
    };
  });
}
