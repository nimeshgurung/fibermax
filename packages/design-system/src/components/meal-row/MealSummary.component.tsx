import { View } from 'react-native';
import { Pressable, Text } from '../../primitives';
import { space } from '../../tokens';
import { FoodChip } from '../food-chip';
import { MealLead } from './MealLead.component';
import type { Meal } from './meal-row.types';
import { mealRowText } from './meal-row.utils';

type MealSummaryProps = {
  meal: Meal;
  fresh: boolean;
  expanded: boolean;
  leadGap: number;
  onToggle: () => void;
};

export function MealSummary({ meal, fresh, expanded, leadGap, onToggle }: MealSummaryProps) {
  const text = mealRowText(meal, expanded);
  return (
    <Pressable
      feedback="card"
      accessibilityLabel={text.label}
      accessibilityHint={text.hint}
      accessibilityState={{ expanded }}
      onPress={onToggle}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: leadGap,
        paddingVertical: space.md,
      }}
    >
      <MealLead meal={meal} fresh={fresh} />
      <View style={{ flex: 1, gap: space.xs }}>
        <Text variant="headline" emphasized numberOfLines={2}>
          {text.title}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.xxs }}>
          <Text variant="footnote" color="textMuted" tabularNumbers>
            {meal.time}
          </Text>
          {meal.items.map((item) => (
            <FoodChip
              key={item.name}
              name={item.name}
              family={item.family}
              variant="bead"
              beadSize="sm"
            />
          ))}
        </View>
      </View>
      <Text variant="callout" emphasized tabularNumbers color={text.gramsRole}>
        {text.grams}
      </Text>
    </Pressable>
  );
}
