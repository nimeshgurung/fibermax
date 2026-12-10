export const fontFamily = {
  semibold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
  extrabold: 'Figtree_800ExtraBold',
  black: 'Figtree_900Black',
  medium: 'Figtree_500Medium',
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

const LAYOUT_UNITS_PER_POINT = 64;

const snappedLeading = (leading: number) =>
  Math.round((Math.floor(leading * LAYOUT_UNITS_PER_POINT) / LAYOUT_UNITS_PER_POINT) * 100) / 100;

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
  lineHeight: snappedLeading(leading),
  letterSpacing: Math.round(size * trackingEm * 100) / 100,
  weight,
  emphasizedWeight: emphasized,
  maxFontSize: maxSize,
  heading: kind === 'heading',
  numeric: kind === 'numeral',
});

export const typeScale = {
  jumbo: role({
    size: 66,
    leading: 57,
    weight: 'black',
    emphasized: 'black',
    maxSize: 72,
    trackingEm: -0.04,
    kind: 'numeral',
  }),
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
  screenTitle: role({
    size: 36,
    leading: 36,
    weight: 'extrabold',
    emphasized: 'black',
    maxSize: 60,
    trackingEm: -0.02,
    kind: 'heading',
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
  sheetTitle: role({
    size: 34,
    leading: 35.7,
    weight: 'extrabold',
    emphasized: 'black',
    maxSize: 88,
    trackingEm: -0.02,
    kind: 'heading',
  }),
  rowTitle: role({
    size: 16.5,
    leading: 19.8,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 43,
  }),
  rowDetail: role({
    size: 13,
    leading: 16.9,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 34,
  }),
  groupLabel: role({
    size: 13,
    leading: 15.6,
    weight: 'extrabold',
    emphasized: 'black',
    maxSize: 34,
  }),
  stepValue: role({
    size: 22,
    leading: 22,
    weight: 'extrabold',
    emphasized: 'black',
    maxSize: 57,
    kind: 'numeral',
  }),
  hint: role({
    size: 13,
    leading: 17.55,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 34,
  }),
  tileLabel: role({
    size: 13,
    leading: 14.95,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 34,
  }),
  trailingValue: role({
    size: 15,
    leading: 18,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 39,
  }),
  segmentLabel: role({
    size: 14,
    leading: 15.4,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 36,
  }),
  segmentDetail: role({
    size: 11.5,
    leading: 11.5,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 30,
  }),
  quietTitle: role({
    size: 15.5,
    leading: 18.6,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 40,
  }),
  quietDetail: role({
    size: 12.5,
    leading: 16.25,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 33,
  }),
  finePrint: role({
    size: 12.5,
    leading: 17.5,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 32,
  }),
  confirmText: role({
    size: 13.5,
    leading: 18.23,
    weight: 'semibold',
    emphasized: 'extrabold',
    maxSize: 35,
  }),
  confirmButton: role({
    size: 14.5,
    leading: 14.5,
    weight: 'extrabold',
    emphasized: 'black',
    maxSize: 38,
  }),
  islandTitle: role({
    size: 21,
    leading: 24.78,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 55,
    trackingEm: -0.01,
    kind: 'heading',
  }),
  islandBody: role({
    size: 14,
    leading: 19.6,
    weight: 'medium',
    emphasized: 'semibold',
    maxSize: 36,
  }),
  islandWho: role({ size: 13, leading: 13, weight: 'bold', emphasized: 'extrabold', maxSize: 34 }),
  islandTag: role({
    size: 12.5,
    leading: 12.5,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 32,
  }),
  islandItem: role({
    size: 17,
    leading: 20.06,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 44,
  }),
  islandItemSmall: role({
    size: 15.5,
    leading: 18.29,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 40,
  }),
  islandDetail: role({
    size: 13,
    leading: 17.55,
    weight: 'medium',
    emphasized: 'semibold',
    maxSize: 34,
  }),
  islandGrams: role({
    size: 22,
    leading: 22,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 57,
    kind: 'numeral',
  }),
  islandFit: role({ size: 14, leading: 18.9, weight: 'semibold', emphasized: 'bold', maxSize: 36 }),
  islandNote: role({
    size: 12.5,
    leading: 16.88,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 32,
  }),
  islandMeta: role({
    size: 12.5,
    leading: 12.5,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 32,
  }),
  islandButton: role({
    size: 16.5,
    leading: 16.5,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 43,
  }),
  islandChip: role({
    size: 15.5,
    leading: 15.5,
    weight: 'semibold',
    emphasized: 'bold',
    maxSize: 40,
  }),
  islandMini: role({ size: 15, leading: 15, weight: 'semibold', emphasized: 'bold', maxSize: 39 }),
  islandPeek: role({
    size: 14.5,
    leading: 15.95,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 38,
  }),
  islandOld: role({ size: 13, leading: 15.6, weight: 'semibold', emphasized: 'bold', maxSize: 34 }),
  pillLabel: role({ size: 17, leading: 17, weight: 'semibold', emphasized: 'bold', maxSize: 44 }),
  spokenQuestion: role({
    size: 15.5,
    leading: 20.15,
    weight: 'bold',
    emphasized: 'extrabold',
    maxSize: 40,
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
