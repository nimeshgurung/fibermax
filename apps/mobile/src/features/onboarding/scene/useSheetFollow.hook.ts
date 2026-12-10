import { spring } from '@fibermax/design-system';
import { useCallback } from 'react';
import { useFrameCallback, useSharedValue } from 'react-native-reanimated';
import type { FrameInfo, SharedValue } from 'react-native-reanimated';

const LONGEST_STEP = 0.05;
const REST_GAP = 0.05;
const REST_SPEED = 0.5;
const { stiffness, damping } = spring.sheet;

export function useSheetFollow(start: number, still: boolean, ceiling: SharedValue<number>) {
  const sheet = useSharedValue(start);
  const target = useSharedValue(start);
  const speed = useSharedValue(0);
  const last = useSharedValue(-1);

  const step = useCallback(
    (frame: FrameInfo) => {
      'worklet';
      const before = last.get();
      last.set(frame.timestamp);
      const goal = Math.min(target.get(), ceiling.get());
      const at = sheet.get();
      if (at === goal && speed.get() === 0) return;
      if (still) {
        sheet.set(goal);
        speed.set(0);
        return;
      }
      const dt =
        before < 0 ? 0 : Math.min(LONGEST_STEP, Math.max(0, (frame.timestamp - before) / 1000));
      const pushed = speed.get() + (-(at - goal) * stiffness - speed.get() * damping) * dt;
      const next = at + pushed * dt;
      if (Math.abs(next - goal) < REST_GAP && Math.abs(pushed) < REST_SPEED) {
        sheet.set(goal);
        speed.set(0);
        return;
      }
      sheet.set(next);
      speed.set(pushed);
    },
    [still, sheet, target, speed, last, ceiling],
  );
  useFrameCallback(step);

  return { sheet, target };
}
