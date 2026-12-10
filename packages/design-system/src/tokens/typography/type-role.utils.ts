import type { FontWeightToken } from './font-family.tokens';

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

export const role = ({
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
