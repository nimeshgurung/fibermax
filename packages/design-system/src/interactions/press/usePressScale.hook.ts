import { useCallback } from 'react';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { pressScale, spring } from '../../tokens';

export type PressFeedback = keyof typeof pressScale | 'none';

const RESTING_SCALE = 1;

export function usePressScale(feedback: PressFeedback) {
  const scale = useSharedValue(RESTING_SCALE);
  const pressedScale = feedback === 'none' ? RESTING_SCALE : pressScale[feedback];

  const pressIn = useCallback(() => {
    scale.set(withSpring(pressedScale, spring.snappy));
  }, [scale, pressedScale]);

  const pressOut = useCallback(() => {
    scale.set(withSpring(RESTING_SCALE, spring.bouncy));
  }, [scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  return { animatedStyle, pressIn, pressOut };
}
