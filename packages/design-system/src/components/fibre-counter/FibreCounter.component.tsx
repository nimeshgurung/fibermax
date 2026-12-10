import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useBump, useCountUp } from '../../motion';
import { Numeral, Text } from '../../primitives';
import { space } from '../../tokens';
import { fibreValueText, goalCaption } from '../food-fibre';

type FibreCounterProps = {
  grams: number;
  goal: number;
  accessibilityLabel?: string;
};

export function FibreCounter({ grams, goal, accessibilityLabel = 'Fibre' }: FibreCounterProps) {
  const shown = useCountUp(grams);
  const { style, bump } = useBump();
  const previousGramsRef = useRef(grams);

  useEffect(() => {
    if (grams > previousGramsRef.current) bump();
    previousGramsRef.current = grams;
  }, [bump, grams]);

  return (
    <View
      accessible
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ text: fibreValueText(grams, goal) }}
      style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.xs }}
    >
      <Animated.View style={[{ transformOrigin: 'left bottom' }, style]}>
        <Numeral value={shown} variant="display" color="primaryStrong" />
      </Animated.View>
      <Text variant="callout" color="textMuted" numberOfLines={1}>
        {goalCaption(goal)}
      </Text>
    </View>
  );
}
