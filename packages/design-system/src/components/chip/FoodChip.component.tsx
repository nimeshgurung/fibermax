import { View } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { radius, space } from '../../tokens';
import { controlShadow } from '../control-style';
import { foodChipAccessibilityLabel, foodChipSwatch } from './chip.utils';
import type { FoodFamily } from './chip.utils';

export type FoodChipProps = {
  label: string;
  family: FoodFamily;
  grams?: number;
};

export function FoodChip({ label, family, grams }: FoodChipProps) {
  const theme = useTheme();
  const swatch = foodChipSwatch(theme.family, family);
  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={foodChipAccessibilityLabel(label, grams)}
      style={{
        alignSelf: 'flex-start',
        paddingVertical: space.sm,
        paddingHorizontal: space.md,
        borderRadius: radius.full,
        backgroundColor: swatch.chip,
        boxShadow: controlShadow('floating', theme),
      }}
    >
      <Text variant="callout" ink={swatch.onChip} emphasized>
        {label}
        {grams === undefined ? null : (
          <Text variant="footnote" ink={swatch.onChip}>{`  ${grams} g`}</Text>
        )}
      </Text>
    </View>
  );
}
