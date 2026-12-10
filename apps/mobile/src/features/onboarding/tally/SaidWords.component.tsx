import { Text, foodSwatch, radius, space, useTheme } from '@fibermax/design-system';
import type { TallyFood } from '@fibermax/api-contract';
import { View } from 'react-native';
import type { LayoutRectangle } from 'react-native';
import { foodGroupFamily } from '../onboarding.constants';
import type { SaidPiece } from '../onboarding.utils';

type SaidWordsProps = {
  pieces: readonly SaidPiece[];
  foods: readonly TallyFood[];
  launched: number;
  onFoodLayout: (food: number, layout: LayoutRectangle) => void;
};

const WORD_SPACE = space.xs;

export function SaidWords({ pieces, foods, launched, onFoodLayout }: SaidWordsProps) {
  const theme = useTheme();
  return (
    <View
      accessible
      accessibilityLabel={pieces.map((piece) => piece.text).join(' ')}
      style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}
    >
      {pieces.map((piece) => {
        const food = piece.food === null ? undefined : foods[piece.food];
        const foodIndex = piece.food;
        const swatch = food ? foodSwatch(theme.family, foodGroupFamily[food.group]) : null;
        return (
          <View
            key={piece.key}
            onLayout={({ nativeEvent }) => {
              if (foodIndex !== null) onFoodLayout(foodIndex, nativeEvent.layout);
            }}
            style={{
              marginLeft: piece.spaceBefore ? WORD_SPACE : 0,
              paddingHorizontal: swatch ? space.xxs : 0,
              borderRadius: radius.sm,
              backgroundColor: swatch?.chip,
              opacity: foodIndex !== null && foodIndex < launched ? 0 : 1,
            }}
          >
            <Text variant="title2" ink={swatch?.onChip}>
              {piece.text}
            </Text>
          </View>
        );
      })}
    </View>
  );
}
