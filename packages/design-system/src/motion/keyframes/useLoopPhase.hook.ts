import type { SharedValue } from 'react-native-reanimated';
import { useFrameCallback, useSharedValue } from 'react-native-reanimated';

const UNSTARTED = -1;

export function useLoopPhase(period: number, running = true): SharedValue<number> {
  const phase = useSharedValue(0);
  const start = useSharedValue(UNSTARTED);
  useFrameCallback((frame) => {
    if (start.get() === UNSTARTED) start.set(frame.timestamp);
    phase.set(((frame.timestamp - start.get()) % period) / period);
  }, running);
  return phase;
}
