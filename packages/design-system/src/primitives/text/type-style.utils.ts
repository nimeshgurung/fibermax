import type { TextStyle } from 'react-native';
import {
  fontFamily,
  maxFontSizeMultiplier,
  resizedType,
  scaledTypeSize,
  typeScale,
} from '../../tokens';
import type { TypeScaleToken } from '../../tokens';

export type TypeStyleOptions = {
  emphasized: boolean;
  tabularNumbers: boolean;
  size?: number;
  leading?: number;
  tracking?: number;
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
  { emphasized, tabularNumbers, size, leading, tracking }: TypeStyleOptions,
  simulatedScale: number | null,
): ResolvedTypeStyle {
  const role = typeScale[variant];
  const type = size === undefined ? role : resizedType(role, size, leading, tracking);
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
