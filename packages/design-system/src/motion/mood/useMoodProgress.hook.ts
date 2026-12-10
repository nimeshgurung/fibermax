import { useEffect } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { approachConfig } from '../config';

export function useMoodProgress(target: number): SharedValue<number> {
  const progress = useSharedValue(target);

  useEffect(() => {
    progress.set(withTiming(target, approachConfig('gentle')));
  }, [progress, target]);

  return progress;
}
