import type { TypeScaleToken } from '../../tokens';

export type NumeralVariant = Extract<
  TypeScaleToken,
  'hero' | 'display' | 'title1' | 'title2' | 'title3' | 'headline' | 'callout'
>;

const SMALLER_UNIT: Partial<Record<NumeralVariant, TypeScaleToken>> = {
  hero: 'title1',
  display: 'title2',
};

const NO_BREAK_SPACE = ' ';

export function unitVariantFor(variant: NumeralVariant): TypeScaleToken {
  return SMALLER_UNIT[variant] ?? variant;
}

export function formatNumeral(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

export function unitSuffix(unit: string | undefined): string {
  return unit ? `${NO_BREAK_SPACE}${unit}` : '';
}

export function countWithUnit(count: number | string, unit: string): string {
  const singular = Number(count) === 1 && /^[a-z]{2,}s$/i.test(unit);
  return `${count} ${singular ? unit.slice(0, -1) : unit}`;
}

export function spokenNumeral(formatted: string, unit: string | undefined): string {
  return unit ? countWithUnit(formatted, unit) : formatted;
}
