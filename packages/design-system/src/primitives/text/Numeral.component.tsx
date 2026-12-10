import { Text } from './Text.component';
import type { TextAlign, TextColor } from './Text.component';
import { formatNumeral, spokenNumeral, unitSuffix, unitVariantFor } from './numeral.utils';
import type { NumeralVariant } from './numeral.utils';

export type NumeralProps = {
  value: number;
  variant?: NumeralVariant;
  unit?: string;
  spokenUnit?: string;
  fractionDigits?: number;
  color?: TextColor;
  unitColor?: TextColor;
  align?: TextAlign;
};

export function Numeral({
  value,
  variant = 'display',
  unit,
  spokenUnit,
  fractionDigits = 0,
  color = 'text',
  unitColor = color,
  align,
}: NumeralProps) {
  const formatted = formatNumeral(value, fractionDigits);
  return (
    <Text
      variant={variant}
      color={color}
      align={align}
      emphasized
      tabularNumbers
      accessibilityRole="text"
      accessibilityLabel={spokenNumeral(formatted, spokenUnit ?? unit)}
    >
      {formatted}
      {unit ? (
        <Text variant={unitVariantFor(variant)} color={unitColor} accessibilityRole="text">
          {unitSuffix(unit)}
        </Text>
      ) : null}
    </Text>
  );
}
