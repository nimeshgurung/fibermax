import { keyframeValue, useKeyframes } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useAnimatedStyle } from 'react-native-reanimated';
import { popsOn } from '../challenges.utils';
import { bumpFrames, popFrames } from './kit.motion';

export function usePop(trigger: unknown, delay = 0, skipFirst = true) {
  const { progress, play } = useKeyframes();
  useEffect(() => {
    if (!popsOn(trigger, skipFirst)) return;
    play({ ...popFrames.play, delay });
  }, [delay, play, skipFirst, trigger]);
  return useAnimatedStyle(() => {
    const at = progress.get();
    return {
      opacity: keyframeValue(at, popFrames.offsets, popFrames.opacity),
      transform: [{ scale: keyframeValue(at, popFrames.offsets, popFrames.scale) }],
    };
  });
}

export function useBumpOn(trigger: unknown, peak = 1.14) {
  const { progress, play } = useKeyframes();
  useEffect(() => {
    if (popsOn(trigger, true)) play(bumpFrames.play);
  }, [play, trigger]);
  return useAnimatedStyle(() => ({
    transform: [{ scale: keyframeValue(progress.get(), bumpFrames.offsets, [1, peak, 1]) }],
  }));
}

export type PopStyle = ReturnType<typeof usePop>;
export type BumpStyle = ReturnType<typeof useBumpOn>;
