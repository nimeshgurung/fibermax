import type { TextStyle } from 'react-native';
import { fontFamily, maxFontSizeMultiplier, scaledTypeSize, typeScale } from '../../tokens';
import type { TypeScaleToken } from '../../tokens';

export type TypeStyleOptions = {
  emphasized: boolean;
  tabularNumbers: boolean;
};

export type ResolvedTypeStyle = {
  style: TextStyle;
  allowFontScaling: boolean;
  maxFontSizeMultiplier: number;
  heading: boolean;
};

const TABULAR_NUMBERS: TextStyle['fontVariant'] = ['tabular-nums'];

export function resolveTypeStyle(
  variant: TypeScaleToken,
  { emphasized, tabularNumbers }: TypeStyleOptions,
  simulatedScale: number | null,
): ResolvedTypeStyle {
  const type = typeScale[variant];
  return {
    style: {
      ...scaledTypeSize(type, simulatedScale ?? 1),
      fontFamily: fontFamily[emphasized ? type.emphasizedWeight : type.weight],
      fontVariant: tabularNumbers || type.numeric ? TABULAR_NUMBERS : undefined,
    },
    allowFontScaling: simulatedScale === null,
    maxFontSizeMultiplier: maxFontSizeMultiplier(type),
    heading: type.heading,
  };
}
