export const fontFamily = {
  semibold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
  extrabold: 'Figtree_800ExtraBold',
  black: 'Figtree_900Black',
} as const;

export type FontWeightToken = keyof typeof fontFamily;

type TypeKind = 'text' | 'heading' | 'numeral';

export type TypeStyle = {
  fontSize: number;
  lineHeight: number;
  letterSpacing: number;
  weight: FontWeightToken;
  emphasizedWeight: FontWeightToken;
  maxFontSize: number;
  heading: boolean;
  numeric: boolean;
};

type RoleSpec = {
  size: number;
  leading: number;
  weight: FontWeightToken;
  emphasized: FontWeightToken;
  maxSize: number;
  trackingEm?: number;
  kind?: TypeKind;
};

const role = ({
  size,
  leading,
  weight,
  emphasized,
  maxSize,
  trackingEm = 0,
  kind = 'text',
}: RoleSpec): TypeStyle => ({
  fontSize: size,
  lineHeight: leading,
  letterSpacing: Math.round(size * trackingEm * 100) / 100,
  weight,
  emphasizedWeight: emphasized,
  maxFontSize: maxSize,
  heading: kind === 'heading',
  numeric: kind === 'numeral',
});

export const typeScale = {
  hero: role({
    size: 54,
    leading: 58,
    weight: 'black',
    emphasized: 'black',
    maxSize: 64,
    trackingEm: -0.04,
    kind: 'numeral',
  }),
  display: role({
    size: 46,
    leading: 50,
    weight: 'black',
    emphasized: 'black',
    maxSize: 60,
    trackingEm: -0.03,
    kind: 'numeral',
  }),
  largeTitle: role({
    size: 34,
    leading: 41,
    weight: 'extrabold',
    emphasized: 'black',
    maxSize: 60,
    trackingEm: -0.02,
    kind: 'heading',
  }),
  title1: role({
    size: 28,
    leading: 34,
    weight: 'extrabold',
    emphasized: 'black',
    maxSize: 58,
    trackingEm: -0.02,
    kind: 'heading',
  }),
  title2: role({
    size: 22,
    leading: 28,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 56,
    trackingEm: -0.01,
    kind: 'heading',
  }),
  title3: role({
    size: 20,
    leading: 25,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 55,
    trackingEm: -0.01,
    kind: 'heading',
  }),
  headline: role({ size: 17, leading: 22, weight: 'bold', emphasized: 'extrabold', maxSize: 53 }),
  body: role({ size: 17, leading: 22, weight: 'semibold', emphasized: 'extrabold', maxSize: 53 }),
  callout: role({
    size: 16,
    leading: 21,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 51,
  }),
  subheadline: role({
    size: 15,
    leading: 20,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 49,
  }),
  footnote: role({
    size: 13,
    leading: 18,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 44,
  }),
  caption1: role({
    size: 12,
    leading: 16,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 43,
    trackingEm: 0.005,
  }),
  caption2: role({
    size: 11,
    leading: 13,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 40,
    trackingEm: 0.01,
  }),
} as const satisfies Record<string, TypeStyle>;

export type TypeScaleToken = keyof typeof typeScale;

export const contentSizeCategories = [
  { name: 'Extra small', fontScale: 0.823 },
  { name: 'Small', fontScale: 0.882 },
  { name: 'Medium', fontScale: 0.941 },
  { name: 'Default', fontScale: 1 },
  { name: 'Extra large', fontScale: 1.118 },
  { name: 'Extra extra large', fontScale: 1.235 },
  { name: 'Extra extra extra large', fontScale: 1.353 },
  { name: 'Accessibility 1', fontScale: 1.786 },
  { name: 'Accessibility 2', fontScale: 2.143 },
  { name: 'Accessibility 3', fontScale: 2.643 },
  { name: 'Accessibility 4', fontScale: 3.143 },
  { name: 'Accessibility 5', fontScale: 3.571 },
] as const;

export const accessibilityFontScale = 1.786;
