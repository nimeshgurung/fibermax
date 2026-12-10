import { Text, radius, space, useTheme } from '@fibermax/design-system';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { useArcFlight } from '@fibermax/design-system';
import type { Food } from '@/shared/meals';

type FoodFlightProps = {
  flight: ReturnType<typeof useArcFlight>;
  food: Food | null;
};

export function FoodFlight({ flight, food }: FoodFlightProps) {
  const { color } = useTheme();
  return (
    <View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }]}>
      <Animated.View
        style={[
          {
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: space.sm,
            borderRadius: radius.full,
            backgroundColor: color.primary,
          },
          flight.style,
        ]}
      >
        <Animated.View style={flight.labelStyle}>
          <Text variant="subheadline" color="onPrimary" emphasized numberOfLines={1}>
            {food ? `${food.emoji} ${food.label} ${food.grams} g` : ''}
          </Text>
        </Animated.View>
      </Animated.View>
    </View>
  );
}
