import { useAnimatedStyle } from 'react-native-reanimated';
import { keyframeValue, useKeyframes } from './useKeyframes.hook';

const POP_OFFSETS = [0, 0.35, 1] as const;

export function usePop(peak: number, length: number) {
  const { progress, play } = useKeyframes(length, 'springy');
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: keyframeValue(progress, POP_OFFSETS, [1, peak, 1]) }],
  }));
  return { style, pop: play };
}
