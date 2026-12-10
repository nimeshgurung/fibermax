import { Suspense, lazy } from 'react';
import type { ColonyInput } from './useColonyPicture.hook';

const SkiaCanvas = lazy(async () => {
  const { GutColonyCanvas } = await import('./GutColonyCanvas.component');
  return { default: GutColonyCanvas };
});

export type GutColonyProps = ColonyInput;

export function GutColony(props: GutColonyProps) {
  return (
    <Suspense fallback={null}>
      <SkiaCanvas {...props} />
    </Suspense>
  );
}
