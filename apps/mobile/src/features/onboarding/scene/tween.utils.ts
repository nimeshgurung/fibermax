import { Easing, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

export function lerp(from: number, to: number, amount: number): number {
  'worklet';
  return from + (to - from) * amount;
}

export function band(start: number, end: number, value: number): number {
  'worklet';
  const t = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

type Placed = { x: number; y: number; w: number; h: number; rot: number; k: number };

export function placedBox(f: Placed, radius: number, opacity: number) {
  'worklet';
  return {
    opacity,
    width: f.w,
    height: f.h,
    borderRadius: radius,
    transform: [
      { translateX: f.x - f.w / 2 },
      { translateY: f.y - f.h / 2 },
      { rotate: `${f.rot}deg` },
      { scale: f.k },
    ],
  };
}

export function tween(driver: SharedValue<number>, ms: number, still: boolean): Promise<void> {
  return new Promise((resolve) => {
    const done = () => {
      resolve();
    };
    if (still || ms <= 0) {
      driver.set(1);
      done();
      return;
    }
    driver.set(0);
    driver.set(
      withTiming(1, { duration: ms, easing: Easing.linear }, () => {
        scheduleOnRN(done);
      }),
    );
  });
}
