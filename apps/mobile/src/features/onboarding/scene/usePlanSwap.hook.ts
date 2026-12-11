import { timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect } from 'react';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { useScene } from './scene.context';

const SWAP_MS = 420;
const PAGE = { plan: 1, join: 2 } as const;

export function usePlanSwap(): SharedValue<number> {
  const { look } = useScene();
  const reduceMotion = usePrefersReducedMotion();
  const page = look.step === 'plan' ? PAGE.plan : look.step === 'join' ? PAGE.join : 0;
  const swap = useSharedValue(page);
  useEffect(() => {
    swap.set(withTiming(page, timingConfig(SWAP_MS, { easing: 'decelerate', reduceMotion })));
  }, [page, reduceMotion, swap]);
  return swap;
}
