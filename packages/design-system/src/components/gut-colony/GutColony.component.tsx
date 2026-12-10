import { Suspense, lazy } from 'react';
import { Platform } from 'react-native';
import type { ColonyInput } from './useColonyPicture.hook';

const SkiaCanvas = lazy(async () => {
  if (Platform.OS === 'web') {
    const { LoadSkiaWeb } = await import('@shopify/react-native-skia/lib/module/web');
    await LoadSkiaWeb({ locateFile: (file: string) => `/${file}` });
  }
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
