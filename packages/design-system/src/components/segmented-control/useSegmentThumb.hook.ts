import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { usePressScale } from '../../interactions';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { segmentWidth } from './segmented-control.utils';

export function useSegmentThumb(selectedIndex: number, count: number, inset: number) {
  const reduceMotion = usePrefersReducedMotion();
  const position = useSharedValue(selectedIndex);
  const width = useSharedValue(0);
  const squeeze = usePressScale('button');

  useEffect(() => {
    position.set(
      withTiming(selectedIndex, timingConfig('emphasized', { easing: 'settle', reduceMotion })),
    );
  }, [position, selectedIndex, reduceMotion]);

  const slideStyle = useAnimatedStyle(() => ({
    width: width.get(),
    opacity: width.get() > 0 ? 1 : 0,
    transform: [{ translateX: position.get() * width.get() }],
  }));

  const measureTrack = (trackWidth: number) => {
    width.set(segmentWidth(trackWidth, count, inset));
  };

  return {
    slideStyle,
    squeezeStyle: squeeze.animatedStyle,
    squeezeIn: squeeze.pressIn,
    squeezeOut: squeeze.pressOut,
    measureTrack,
  };
}
