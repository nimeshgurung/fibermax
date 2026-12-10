import { useLayoutEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { usePressScale } from '../../interactions';
import { nextFrame, timingConfig, usePrefersReducedMotion } from '../../motion';
import { segmentWidth } from './segmented-control.utils';
import type { SegmentAppearance } from './segmented-control.utils';

const slideTiming = {
  accent: { length: 'emphasized', easing: 'settle' },
  plain: { length: 'reveal', easing: 'sheet' },
} as const;

export function useSegmentThumb(
  selectedIndex: number,
  count: number,
  inset: number,
  appearance: SegmentAppearance = 'accent',
) {
  const reduceMotion = usePrefersReducedMotion();
  const position = useSharedValue(selectedIndex);
  const width = useSharedValue(0);
  const squeeze = usePressScale('button');

  useLayoutEffect(() => {
    const { length, easing } = slideTiming[appearance];
    const slide = () => {
      position.set(withTiming(selectedIndex, timingConfig(length, { easing, reduceMotion })));
    };
    if (appearance === 'accent') {
      slide();
      return undefined;
    }
    return nextFrame(slide);
  }, [appearance, position, selectedIndex, reduceMotion]);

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
