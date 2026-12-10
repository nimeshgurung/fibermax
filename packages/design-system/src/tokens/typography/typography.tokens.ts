export const fontFamily = {
  medium: 'Figtree_500Medium',
  semibold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
  extrabold: 'Figtree_800ExtraBold',
  black: 'Figtree_900Black',
} as const;

export type FontWeightToken = keyof typeof fontFamily;

export type TypeStyle = {
  fontSize: number;
  lineHeight: number;
  weight: FontWeightToken;
  letterSpacing: number;
};

const style = (
  fontSize: number,
  lineHeight: number,
  weight: FontWeightToken,
  tracking = 0,
): TypeStyle => ({ fontSize, lineHeight, weight, letterSpacing: fontSize * tracking });

export const typeScale = {
  hero: style(54, 54, 'black', -0.04),
  display: style(46, 44, 'black', -0.03),
  largeTitle: style(34, 38, 'extrabold', -0.02),
  title1: style(28, 32, 'extrabold', -0.02),
  title2: style(22, 26, 'bold', -0.01),
  title3: style(20, 24, 'bold', -0.01),
  headline: style(17, 22, 'bold'),
  body: style(17, 22, 'semibold'),
  callout: style(16, 21, 'semibold'),
  subheadline: style(15, 20, 'semibold'),
  footnote: style(13, 18, 'semibold'),
  caption1: style(12, 16, 'bold'),
  caption2: style(11, 13, 'bold'),
} as const satisfies Record<string, TypeStyle>;

export type TypeScaleToken = keyof typeof typeScale;
