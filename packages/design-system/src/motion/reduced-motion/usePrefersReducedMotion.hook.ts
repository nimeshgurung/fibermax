import { use } from 'react';
import { useReducedMotion } from 'react-native-reanimated';
import { ReducedMotionContext } from './reduced-motion.context';

export function usePrefersReducedMotion(): boolean {
  const forced = use(ReducedMotionContext);
  const system = useReducedMotion();
  return forced ?? system;
}
