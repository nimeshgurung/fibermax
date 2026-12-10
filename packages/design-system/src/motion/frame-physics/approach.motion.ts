import { defineAnimation } from 'react-native-reanimated';
import { frameStep } from './frame-step.utils';
import type { Animation } from 'react-native-reanimated';

type ApproachAnimation = Animation<ApproachAnimation> & {
  current: number;
  toValue: number;
  lastTimestamp: number;
  stepped: boolean;
};

export function withApproach(toValue: number, rate: number, snap: number): number {
  'worklet';
  return defineAnimation<ApproachAnimation>(toValue, () => {
    'worklet';
    const onFrame = (animation: ApproachAnimation, now: number) => {
      const dt = frameStep(animation, now);
      if (dt === 0) return false;
      animation.current += (toValue - animation.current) * (1 - Math.exp(-dt * rate));
      if (Math.abs(toValue - animation.current) >= snap) return false;
      animation.current = toValue;
      return true;
    };
    const onStart = (animation: ApproachAnimation, value: number, now: number) => {
      animation.current = value;
      animation.lastTimestamp = now;
      animation.stepped = false;
    };
    return {
      onFrame,
      onStart,
      current: toValue,
      toValue,
      lastTimestamp: 0,
      stepped: false,
      callback: undefined,
    } as ApproachAnimation;
  }) as unknown as number;
}
