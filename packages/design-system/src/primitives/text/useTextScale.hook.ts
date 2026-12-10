import { use, useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { accessibilityFontScale, scaledTypeSize, typeScale } from '../../tokens';
import type { ScaledTypeSize, TypeScaleToken } from '../../tokens';
import { TextScaleContext } from './text-scale.context';

export type TextScale = {
  fontScale: number;
  isAccessibilitySize: boolean;
  sizeOf: (variant: TypeScaleToken) => ScaledTypeSize;
};

export function useTextScale(): TextScale {
  const simulatedScale = use(TextScaleContext);
  const { fontScale: systemScale } = useWindowDimensions();
  const fontScale = simulatedScale ?? systemScale;
  return useMemo(
    () => ({
      fontScale,
      isAccessibilitySize: fontScale >= accessibilityFontScale,
      sizeOf: (variant: TypeScaleToken) => scaledTypeSize(typeScale[variant], fontScale),
    }),
    [fontScale],
  );
}
