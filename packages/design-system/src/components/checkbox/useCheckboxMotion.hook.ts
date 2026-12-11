import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { checkboxGeometry } from './checkbox.constants';

export function useCheckboxMotion(value: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const checked = useSharedValue(value ? 1 : 0);
  const pressed = useSharedValue(0);

  useEffect(() => {
    checked.set(
      withTiming(value ? 1 : 0, timingConfig('emphasized', { easing: 'overshoot', reduceMotion })),
    );
  }, [checked, value, reduceMotion]);

  const boxStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.get() * (1 - checkboxGeometry.pressedScale) }],
  }));

  const fillStyle = useAnimatedStyle(() => {
    const amount = checked.get();
    const { emptyScale } = checkboxGeometry;
    return {
      opacity: Math.min(1, Math.max(0, amount)),
      transform: [{ scale: emptyScale + (1 - emptyScale) * amount }],
    };
  });

  const press = (down: boolean) => {
    pressed.set(withTiming(down ? 1 : 0, timingConfig('quick', { reduceMotion })));
  };

  return { boxStyle, fillStyle, press };
}
