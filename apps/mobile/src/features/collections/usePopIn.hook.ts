import { keyframeValue, useKeyframes } from '@fibermax/design-system';
import type { KeyframePlay } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useAnimatedStyle } from 'react-native-reanimated';
import type { Track } from './collections.motion';

type PopIn = { play: KeyframePlay; scale: Track; opacity: Track };

export function usePopIn(motion: PopIn, delay: number | null) {
  const pop = useKeyframes(delay === null ? 1 : 0);
  const { play } = pop;
  useEffect(() => {
    if (delay !== null) play({ ...motion.play, delay });
  }, [delay, motion.play, play]);
  return useAnimatedStyle(() => {
    const t = pop.progress.get();
    return {
      opacity: keyframeValue(t, motion.opacity.offsets, motion.opacity.values),
      transform: [{ scale: keyframeValue(t, motion.scale.offsets, motion.scale.values) }],
    };
  });
}
