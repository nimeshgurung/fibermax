import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import { usePrefersReducedMotion } from '../../motion';
import { mascotBlink } from '../../tokens';

export function useMascotBlink(blinking: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const shut = useSharedValue(0);

  useEffect(() => {
    shut.set(0);
    if (!blinking || reduceMotion) return;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = (wait: number) => {
      timer = setTimeout(() => {
        shut.set(1);
        timer = setTimeout(() => {
          shut.set(0);
          schedule(mascotBlink.gapMin + Math.random() * mascotBlink.gapSpread);
        }, mascotBlink.shut);
      }, wait);
    };
    schedule(mascotBlink.firstAfter);
    return () => {
      clearTimeout(timer);
      shut.set(0);
    };
  }, [blinking, reduceMotion, shut]);

  return useAnimatedStyle(() => ({ opacity: shut.get() }));
}
