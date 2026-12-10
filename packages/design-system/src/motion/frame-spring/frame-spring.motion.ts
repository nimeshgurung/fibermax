import { defineAnimation } from 'react-native-reanimated';
import type { AnimationCallback } from 'react-native-reanimated';
import { spring, springStepping } from '../../tokens';
import type { SpringName, SpringSteppingName } from '../../tokens';
import { advanceFrameSpring } from './frame-spring.utils';
import type { FrameSpringMotion, FrameSpringPhysics } from './frame-spring.utils';

export type FrameSpringConfig = FrameSpringPhysics & {
  velocity?: number;
  reduceMotion: boolean;
};

type FrameSpringOptions = {
  velocity?: number;
  finishPast?: number;
  reduceMotion?: boolean;
};

type FrameSpringState = FrameSpringMotion & {
  lastTimestamp: number;
  callback?: AnimationCallback;
  reduceMotion: boolean;
  onFrame: (state: FrameSpringState, now: number) => boolean;
  onStart: (
    state: FrameSpringState,
    value: number,
    now: number,
    previous: { velocity?: number } | null,
  ) => void;
};

export function frameSpringConfig(
  name: SpringName,
  stepping: SpringSteppingName,
  { velocity, finishPast, reduceMotion = false }: FrameSpringOptions = {},
): FrameSpringConfig {
  const { stiffness, damping } = spring[name];
  return { ...springStepping[stepping], stiffness, damping, velocity, finishPast, reduceMotion };
}

export function withFrameSpring(
  toValue: number,
  config: FrameSpringConfig,
  callback?: AnimationCallback,
): number {
  'worklet';
  return defineAnimation<FrameSpringState>(toValue, () => {
    'worklet';
    const onStart: FrameSpringState['onStart'] = (state, value, now, previous) => {
      state.current = value;
      state.start = value;
      state.lastTimestamp = now;
      state.velocity = config.velocity ?? previous?.velocity ?? 0;
    };
    const onFrame: FrameSpringState['onFrame'] = (state, now) => {
      const elapsed = now - state.lastTimestamp;
      state.lastTimestamp = now;
      if (!config.reduceMotion) return advanceFrameSpring(state, elapsed, config);
      state.current = state.toValue;
      return true;
    };
    return {
      onStart,
      onFrame,
      toValue,
      current: toValue,
      start: toValue,
      velocity: 0,
      lastTimestamp: 0,
      callback,
      reduceMotion: false,
    };
  }) as unknown as number;
}
