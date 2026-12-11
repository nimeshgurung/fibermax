import { fontLineBoxEm } from './font-family.tokens';
import type { TypeStyle } from './typography.tokens';

export type ScaledTypeSize = {
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
};

const roundToHundredths = (value: number) => Math.round(value * 100) / 100;

export function maxFontSizeMultiplier(style: TypeStyle): number {
  return Math.floor((style.maxFontSize / style.fontSize) * 100) / 100;
}

export function scaledTypeSize(style: TypeStyle, fontScale: number): ScaledTypeSize {
  const scale = Math.min(fontScale, style.maxFontSize / style.fontSize);
  return {
    fontSize: roundToHundredths(style.fontSize * scale),
    lineHeight: roundToHundredths(style.lineHeight * scale),
    letterSpacing: roundToHundredths(style.letterSpacing * scale),
  };
}

export function resizedType(
  style: TypeStyle,
  size: number,
  leading?: number,
  trackingEm = 0,
): TypeStyle {
  const ratio = size / style.fontSize;
  return {
    ...style,
    fontSize: size,
    lineHeight: leading ?? roundToHundredths(style.lineHeight * ratio),
    letterSpacing: roundToHundredths(size * trackingEm),
    maxFontSize: roundToHundredths(style.maxFontSize * ratio),
  };
}

export function glyphRoom({ fontSize, lineHeight }: ScaledTypeSize): {
  lineHeight?: number;
  marginVertical?: number;
} {
  const lineBox = roundToHundredths(fontSize * fontLineBoxEm);
  if (lineHeight >= lineBox) return {};
  return { lineHeight: lineBox, marginVertical: roundToHundredths((lineHeight - lineBox) / 2) };
}
