import { useEffect } from 'react';
import {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { switchGeometry } from './switch.constants';
import { switchKnobFrame } from './switch.utils';

type TrackColours = {
  off: string;
  on: string;
};

export function useSwitchMotion(value: boolean, colours: TrackColours) {
  const reduceMotion = usePrefersReducedMotion();
  const onProgress = useSharedValue(value ? 1 : 0);
  const pressProgress = useSharedValue(0);

  useEffect(() => {
    onProgress.set(
      withTiming(value ? 1 : 0, timingConfig('emphasized', { easing: 'overshoot', reduceMotion })),
    );
  }, [onProgress, value, reduceMotion]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(onProgress.get(), [0, 1], [colours.off, colours.on]),
  }));

  const knobStyle = useAnimatedStyle(() => {
    const frame = switchKnobFrame(onProgress.get(), pressProgress.get(), switchGeometry);
    return { width: frame.width, transform: [{ translateX: frame.offset }] };
  });

  const press = (pressed: boolean) => {
    pressProgress.set(withTiming(pressed ? 1 : 0, timingConfig('quick', { reduceMotion })));
  };

  return { trackStyle, knobStyle, press };
}
