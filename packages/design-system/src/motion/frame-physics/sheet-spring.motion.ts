import { defineAnimation } from 'react-native-reanimated';
import { frameStep } from './frame-step.utils';
import type { Animation, AnimationObject } from 'react-native-reanimated';
import { spring } from '../../tokens';

const REST_DISTANCE = 0.05;
const REST_SPEED = 0.5;

type SheetSpringAnimation = Animation<SheetSpringAnimation> & {
  current: number;
  toValue: number;
  velocity: number;
  lastTimestamp: number;
  stepped: boolean;
};

export function withSheetSpring(toValue: number, velocity?: number): number {
  'worklet';
  return defineAnimation<SheetSpringAnimation>(toValue, () => {
    'worklet';
    const onFrame = (animation: SheetSpringAnimation, now: number) => {
      const dt = frameStep(animation, now);
      if (dt === 0) return false;
      const pull = -(animation.current - toValue) * spring.sheet.stiffness;
      animation.velocity += (pull - animation.velocity * spring.sheet.damping) * dt;
      animation.current += animation.velocity * dt;
      const resting =
        Math.abs(animation.current - toValue) < REST_DISTANCE &&
        Math.abs(animation.velocity) < REST_SPEED;
      if (!resting) return false;
      animation.current = toValue;
      animation.velocity = 0;
      return true;
    };
    const onStart = (
      animation: SheetSpringAnimation,
      value: number,
      now: number,
      previous: AnimationObject | null,
    ) => {
      const carried = (previous as SheetSpringAnimation | null)?.velocity;
      animation.current = value;
      animation.lastTimestamp = now;
      animation.stepped = false;
      animation.velocity = velocity ?? carried ?? 0;
    };
    return {
      onFrame,
      onStart,
      current: toValue,
      toValue,
      velocity: velocity ?? 0,
      lastTimestamp: 0,
      stepped: false,
      callback: undefined,
    } as SheetSpringAnimation;
  }) as unknown as number;
}
