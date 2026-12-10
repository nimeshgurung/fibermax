import { View } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { radius, space } from '../../tokens';
import { ColourSwatch } from '../colour-swatch';
import { foodSwatch, spokenAmount } from '../food-fibre';
import type { FoodFamily } from '../food-fibre';
import { surfaceShadow } from '../surface-shadow';

type FoodChipProps = {
  name: string;
  family: FoodFamily;
  grams?: number;
  variant?: 'chip' | 'bead';
};

export function FoodChip({ name, family, grams, variant = 'chip' }: FoodChipProps) {
  const theme = useTheme();
  const swatch = foodSwatch(theme.family, family);
  const label = grams === undefined ? name : `${name}, ${spokenAmount(grams, 'g')}`;

  if (variant === 'bead') {
    return <ColourSwatch size="small" colour={swatch.chip} accessibilityLabel={label} />;
  }

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={label}
      style={{
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: space.xs,
        paddingVertical: space.sm,
        paddingHorizontal: space.md,
        borderRadius: radius.full,
        backgroundColor: swatch.chip,
        boxShadow: surfaceShadow('floating', theme),
      }}
    >
      <Text variant="subheadline" emphasized ink={swatch.onChip} numberOfLines={1}>
        {name}
      </Text>
      {grams === undefined ? null : (
        <Text variant="footnote" ink={swatch.onChip} tabularNumbers>
          {`${grams} g`}
        </Text>
      )}
    </View>
  );
}
