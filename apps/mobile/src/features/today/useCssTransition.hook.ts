import { useFrameCallback, useSharedValue } from 'react-native-reanimated';
import type { EasingFunction } from 'react-native-reanimated';

type Run = { from: number; to: number; start: number; now: number };

type CssTransition = { initial: number; duration: number; easing: EasingFunction };

export function useCssTransition(
  target: () => number,
  { initial, duration, easing }: CssTransition,
) {
  const shown = useSharedValue(initial);
  const run = useSharedValue<Run>({ from: initial, to: initial, start: 0, now: initial });
  useFrameCallback((frame) => {
    const goal = target();
    const at = frame.timestamp;
    const state = run.get();
    const next =
      goal === state.to ? state : { from: state.now, to: goal, start: at, now: state.now };
    const progress = Math.min(1, Math.max(0, (at - next.start) / duration));
    const now = next.from + (next.to - next.from) * easing(progress);
    run.set({ ...next, now });
    if (now !== shown.get()) shown.set(now);
  });
  return shown;
}
