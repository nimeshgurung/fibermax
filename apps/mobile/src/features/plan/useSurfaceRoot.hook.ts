import { useMemo, useRef } from 'react';
import type Animated from 'react-native-reanimated';
import { useAnimatedRef, useScrollOffset } from 'react-native-reanimated';
import type { OutsidePress, PlanSurface } from './plan-surface.context';
import { scrollToReveal } from './plan.utils';

export function useSurfaceRoot() {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const offset = useScrollOffset(scrollRef);
  const outsideRef = useRef<OutsidePress>(null);
  const insideRef = useRef(false);
  const surface = useMemo<PlanSurface>(
    () => ({
      keepInView: (top, height) => {
        const dy = scrollToReveal(top, height);
        if (Math.abs(dy) > 1) scrollRef.current?.scrollTo({ y: offset.get() + dy, animated: true });
      },
      onOutsidePress: (handler) => {
        outsideRef.current = handler;
      },
      markInside: () => {
        insideRef.current = true;
        return false;
      },
    }),
    [offset, scrollRef],
  );
  const onPressCapture = () => {
    insideRef.current = false;
    setTimeout(() => {
      if (!insideRef.current) outsideRef.current?.();
    }, 0);
    return false;
  };
  return { scrollRef, offset, surface, onPressCapture };
}
