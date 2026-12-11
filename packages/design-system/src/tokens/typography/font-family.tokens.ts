export const fontFamily = {
  semibold: 'Figtree_600SemiBold',
  bold: 'Figtree_700Bold',
  extrabold: 'Figtree_800ExtraBold',
  black: 'Figtree_900Black',
  medium: 'Figtree_500Medium',
} as const;

export type FontWeightToken = keyof typeof fontFamily;

export const fontLineBoxEm = 1.2;
