import { View } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { radius } from '../../tokens';
import { Sticker, stickerMeasure } from '../sticker';
import type { Meal } from './meal-row.types';
import { mealLeadContent } from './meal-row.utils';

type MealLeadProps = {
  meal: Meal;
  fresh: boolean;
};

export function MealLead({ meal, fresh }: MealLeadProps) {
  const theme = useTheme();
  const lead = mealLeadContent(meal);
  if (lead.kind === 'sticker') {
    return (
      <Sticker
        accessibilityLabel={lead.label}
        source={meal.sticker?.source}
        emoji={meal.sticker?.emoji}
        family={lead.family}
        landOnMount={fresh}
      />
    );
  }
  const { dimension } = stickerMeasure.thumb;
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width: dimension,
        height: dimension,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: theme.color.surfaceVariant,
      }}
    >
      <Text variant="title3" color="textAccent">
        {lead.glyph}
      </Text>
    </View>
  );
}
