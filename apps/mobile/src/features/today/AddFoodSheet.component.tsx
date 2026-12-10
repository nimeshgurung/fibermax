import { Card, ModalSheet, Text, space } from '@fibermax/design-system';
import { View } from 'react-native';
import { foodCatalogue } from '@/shared/meals';
import type { Food } from '@/shared/meals';

type AddFoodSheetProps = {
  visible: boolean;
  onDismiss: () => void;
  onPick: (food: Food) => void;
};

const TILE_WIDTH = '48%';

export function AddFoodSheet({ visible, onDismiss, onPick }: AddFoodSheetProps) {
  return (
    <ModalSheet visible={visible} onDismiss={onDismiss} title="Add food" closeLabel="Close">
      <Text variant="subheadline" color="textMuted">
        Tap something you’ve just eaten. Any amount counts.
      </Text>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          rowGap: space.sm,
          paddingTop: space.md,
        }}
      >
        {foodCatalogue.map((food) => (
          <Card
            key={food.label}
            elevation="low"
            padding="md"
            corner="lg"
            accessibilityLabel={`${food.label}, about ${food.grams} grams of fibre`}
            onPress={() => {
              onPick(food);
            }}
            style={{ width: TILE_WIDTH }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
              <Text variant="title2">{food.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text variant="subheadline" emphasized numberOfLines={1}>
                  {food.label}
                </Text>
                <Text variant="footnote" color="textMuted">
                  {`${food.grams} g fibre`}
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </View>
    </ModalSheet>
  );
}
