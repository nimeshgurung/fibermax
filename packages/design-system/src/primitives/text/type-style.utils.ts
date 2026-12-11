import type { TextStyle } from 'react-native';
import {
  fontFamily,
  glyphRoom,
  italicFontFamily,
  maxFontSizeMultiplier,
  resizedType,
  scaledTypeSize,
  typeScale,
} from '../../tokens';
import type { FontWeightToken, TypeScaleToken } from '../../tokens';

export type TypeStyleOptions = {
  emphasized: boolean;
  tabularNumbers: boolean;
  italic?: boolean;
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

function faceFor(weight: FontWeightToken, italic: boolean): TextStyle {
  if (!italic) return { fontFamily: fontFamily[weight] };
  const faces: Partial<Record<FontWeightToken, string>> = italicFontFamily;
  const face = faces[weight];
  return face ? { fontFamily: face } : { fontFamily: fontFamily[weight], fontStyle: 'italic' };
}

export function resolveTypeStyle(
  variant: TypeScaleToken,
  { emphasized, tabularNumbers, italic = false, size, leading, tracking }: TypeStyleOptions,
  simulatedScale: number | null,
): ResolvedTypeStyle {
  const role = typeScale[variant];
  const type = size === undefined ? role : resizedType(role, size, leading, tracking);
  const weight = emphasized ? type.emphasizedWeight : type.weight;
  const scaled = scaledTypeSize(type, simulatedScale ?? 1);
  return {
    style: {
      ...scaled,
      ...glyphRoom(scaled),
      ...faceFor(weight, italic),
      fontVariant: tabularNumbers || type.numeric ? TABULAR_NUMBERS : undefined,
    },
    allowFontScaling: simulatedScale === null,
    maxFontSizeMultiplier: maxFontSizeMultiplier(type),
    heading: type.heading,
  };
}
