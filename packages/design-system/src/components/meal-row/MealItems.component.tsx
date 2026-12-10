import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { EntryExitAnimationFunction, BaseAnimationBuilder } from 'react-native-reanimated';
import { Text } from '../../primitives';
import { space } from '../../tokens';
import type { FoodItem } from '../food-fibre';
import { spokenAmount } from '../food-fibre';
import { FoodChip } from '../food-chip';
import { capitalise } from './meal-row.utils';

type LayoutAnimation = BaseAnimationBuilder | EntryExitAnimationFunction;

type MealItemsProps = {
  items: readonly FoodItem[];
  indent: number;
  entering: LayoutAnimation;
  exiting: LayoutAnimation;
};

export function MealItems({ items, indent, entering, exiting }: MealItemsProps) {
  return (
    <Animated.View
      entering={entering}
      exiting={exiting}
      style={{ marginLeft: indent, gap: space.sm, paddingBottom: space.md }}
    >
      {items.map((item) => (
        <View
          key={item.name}
          accessible
          accessibilityLabel={`${item.name}, ${spokenAmount(item.grams, 'g')}`}
          style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}
        >
          <FoodChip name={item.name} family={item.family} variant="bead" beadSize="md" />
          <View style={{ flex: 1 }}>
            <Text variant="subheadline">{capitalise(item.name)}</Text>
          </View>
          <Text variant="subheadline" color="textMuted" emphasized tabularNumbers>
            {`${item.grams} g`}
          </Text>
        </View>
      ))}
    </Animated.View>
  );
}
