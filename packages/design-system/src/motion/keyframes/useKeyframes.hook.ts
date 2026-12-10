import { useCallback, useRef } from 'react';
import { cancelAnimation, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import type { DurationToken, EasingToken } from '../../tokens';
import { timingConfig } from '../config';
import { usePrefersReducedMotion } from '../reduced-motion';
import { nextFrame } from './next-frame.utils';

const idle = () => undefined;

export type KeyframePlay = {
  length: DurationToken | number;
  easing: EasingToken;
  delay?: number;
};

export function keyframeValue(
  progress: number,
  offsets: readonly number[],
  values: readonly number[],
): number {
  'worklet';
  const last = offsets.length - 1;
  if (last < 1) return values[0] ?? 0;
  let index = 1;
  while (index < last && progress > (offsets[index] ?? 1)) index += 1;
  const start = offsets[index - 1] ?? 0;
  const end = offsets[index] ?? 1;
  const from = values[index - 1] ?? 0;
  const to = values[index] ?? from;
  const span = end - start;
  return span > 0 ? from + ((to - from) * (progress - start)) / span : to;
}

export function useKeyframes(resting = 1): {
  progress: SharedValue<number>;
  play: (options: KeyframePlay) => void;
} {
  const reduceMotion = usePrefersReducedMotion();
  const progress = useSharedValue(resting);
  const pendingRef = useRef<() => void>(idle);
  const play = useCallback(
    ({ length, easing, delay = 0 }: KeyframePlay) => {
      cancelAnimation(progress);
      pendingRef.current();
      if (reduceMotion) {
        progress.set(1);
        return;
      }
      progress.set(0);
      pendingRef.current = nextFrame(() => {
        progress.set(withDelay(delay, withTiming(1, timingConfig(length, { easing }))));
      });
    },
    [progress, reduceMotion],
  );
  return { progress, play };
}
