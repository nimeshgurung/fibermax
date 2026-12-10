import { countWithUnit, space, Text, useBump, useCountUp } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { DemoCard } from './DemoCard.component';

export function CountUpDemo() {
  const [grams, setGrams] = useState(0);
  const shown = useCountUp(grams);
  const { style, bump } = useBump();
  const add = (amount: number) => {
    setGrams((current) => current + amount);
    bump();
  };
  return (
    <DemoCard
      title="Grams count up"
      caption="The number eases toward the new total at 5 per second and bumps when food lands. Counting is not movement, so it keeps running under reduced motion; the bump does not."
      actions={[
        {
          label: '+4 g',
          onPress: () => {
            add(4);
          },
        },
        {
          label: '+12 g',
          onPress: () => {
            add(12);
          },
        },
        {
          label: 'Reset',
          onPress: () => {
            setGrams(0);
          },
        },
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.xs }}>
        <Animated.View style={style}>
          <Text variant="display" accessibilityLabel={countWithUnit(grams, 'grams')}>
            {shown}
          </Text>
        </Animated.View>
        <Text variant="title3" color="textMuted">
          g
        </Text>
      </View>
    </DemoCard>
  );
}
