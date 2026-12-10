import { useCallback } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { timingConfig } from '../config';
import type { Point } from '../curves';
import { usePrefersReducedMotion } from '../reduced-motion';
import { flightFrame } from './arc-flight.utils';
import type { FlightPath, Rect } from './arc-flight.utils';

const restingPath: FlightPath = {
  from: { x: 0, y: 0, width: 0, height: 0 },
  to: { x: 0, y: 0 },
};

export function useArcFlight() {
  const reduceMotion = usePrefersReducedMotion();
  const path = useSharedValue(restingPath);
  const progress = useSharedValue(0);
  const opacity = useSharedValue(0);

  const style = useAnimatedStyle(() => {
    const frame = flightFrame(path.get(), progress.get());
    return {
      position: 'absolute' as const,
      left: 0,
      top: 0,
      width: frame.width,
      height: frame.height,
      opacity: opacity.get(),
      transform: [
        { translateX: frame.x - frame.width / 2 },
        { translateY: frame.y - frame.height / 2 },
        { scale: frame.scale },
      ],
    };
  });

  const labelStyle = useAnimatedStyle(() => ({
    opacity: flightFrame(path.get(), progress.get()).labelOpacity,
  }));

  const launch = useCallback(
    (from: Rect, to: Point, onLand?: () => void) => {
      const land = (finished?: boolean) => {
        'worklet';
        if (!finished) return;
        opacity.set(0);
        if (onLand) scheduleOnRN(onLand);
      };
      path.set({ from, to });
      progress.set(0);
      opacity.set(1);
      if (reduceMotion) {
        opacity.set(withTiming(0, timingConfig('brief'), land));
        return;
      }
      progress.set(withTiming(1, timingConfig('long', { easing: 'travel' }), land));
    },
    [opacity, path, progress, reduceMotion],
  );

  return { style, labelStyle, launch };
}
