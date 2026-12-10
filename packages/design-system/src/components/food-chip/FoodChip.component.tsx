import { View } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { iconSize, radius, space } from '../../tokens';
import type { IconSizeToken } from '../../tokens';
import { elevationShadow } from '../elevation-shadow';
import { foodSwatch, readableTextRole } from '../food-fibre';
import type { FoodFamily } from '../food-fibre';
import { spokenAmount } from '../food-fibre';

type FoodChipProps = {
  name: string;
  family: FoodFamily;
  grams?: number;
  variant?: 'chip' | 'bead';
  beadSize?: IconSizeToken;
};

export function FoodChip({
  name,
  family,
  grams,
  variant = 'chip',
  beadSize = 'lg',
}: FoodChipProps) {
  const theme = useTheme();
  const swatch = foodSwatch(theme.family, family);
  const label = grams === undefined ? name : `${name}, ${spokenAmount(grams, 'g')}`;

  if (variant === 'bead') {
    return (
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={label}
        style={{
          width: iconSize[beadSize],
          height: iconSize[beadSize],
          borderRadius: radius.full,
          backgroundColor: swatch.chip,
        }}
      />
    );
  }

  const textRole = readableTextRole(swatch.chip, theme.color);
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
        boxShadow: elevationShadow('floating', theme),
      }}
    >
      <Text variant="subheadline" emphasized color={textRole} numberOfLines={1}>
        {name}
      </Text>
      {grams === undefined ? null : (
        <Text variant="footnote" color={textRole} tabularNumbers>
          {`${grams} g`}
        </Text>
      )}
    </View>
  );
}
