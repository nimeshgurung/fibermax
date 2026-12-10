import { useCallback } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { duration } from '../../tokens';
import { timingConfig } from '../config';
import { segmentDurations } from '../curves';
import { usePrefersReducedMotion } from '../reduced-motion';
import { stickerLanding, stickerRest } from './sticker-landing.motion';
import type { StickerPose } from './sticker-landing.motion';

const { from, keyframes, perspective } = stickerLanding;
const segments = segmentDurations(
  keyframes.map((frame) => frame.at),
  duration.emphasized,
);

function playKeyframes(value: SharedValue<number>, key: keyof StickerPose) {
  const steps = keyframes.map((frame, index) =>
    withTiming(frame[key], timingConfig(segments[index] ?? 0, { easing: frame.easing })),
  );
  value.set(withSequence(withTiming(from[key], { duration: 0 }), ...steps));
}

export function useStickerLanding() {
  const reduceMotion = usePrefersReducedMotion();
  const tilt = useSharedValue(stickerRest.tilt);
  const rotate = useSharedValue(stickerRest.rotate);
  const scale = useSharedValue(stickerRest.scale);
  const opacity = useSharedValue(1);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [
      { perspective },
      { rotateX: `${tilt.get()}deg` },
      { rotate: `${rotate.get()}deg` },
      { scale: scale.get() },
    ],
  }));

  const land = useCallback(() => {
    if (reduceMotion) {
      opacity.set(
        withSequence(withTiming(0, { duration: 0 }), withTiming(1, timingConfig('brief'))),
      );
      return;
    }
    opacity.set(1);
    playKeyframes(tilt, 'tilt');
    playKeyframes(rotate, 'rotate');
    playKeyframes(scale, 'scale');
  }, [opacity, reduceMotion, rotate, scale, tilt]);

  return { style, land };
}
