import type { ReactNode } from 'react';
import { ReducedMotionContext } from './reduced-motion.context';

type ReducedMotionProviderProps = {
  reduceMotion: boolean | null;
  children: ReactNode;
};

export function ReducedMotionProvider({ reduceMotion, children }: ReducedMotionProviderProps) {
  return <ReducedMotionContext value={reduceMotion}>{children}</ReducedMotionContext>;
}
