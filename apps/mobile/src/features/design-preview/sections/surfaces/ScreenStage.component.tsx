import {
  Card,
  Icon,
  Pressable,
  Screen,
  Text,
  controlHeight,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { ActionPill } from './ActionPill.component';
import { sampleMeals } from './surfaces-preview.data';

type ScreenStageProps = {
  onClose: () => void;
};

function CloseAction({ onPress }: { onPress: () => void }) {
  const { color } = useTheme();
  return (
    <Pressable
      feedback="icon"
      onPress={onPress}
      accessibilityLabel="Close the screen demo"
      style={{
        width: controlHeight.compact,
        height: controlHeight.compact,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: color.surfaceVariant,
      }}
    >
      <Icon name="close" size="sm" color="text" />
    </Pressable>
  );
}

export function ScreenStage({ onClose }: ScreenStageProps) {
  const [gradient, setGradient] = useState(true);
  const [scroll, setScroll] = useState(true);
  return (
    <Screen
      scroll={scroll}
      background={gradient ? 'gradient' : 'plain'}
      title="Plan"
      subtitle="Week 3 · 7 to 13 December"
      trailing={<CloseAction onPress={onClose} />}
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        <ActionPill
          label={gradient ? 'Gradient' : 'Plain'}
          active={gradient}
          onPress={() => {
            setGradient((current) => !current);
          }}
        />
        <ActionPill
          label={scroll ? 'Scrolls' : 'Static'}
          active={scroll}
          onPress={() => {
            setScroll((current) => !current);
          }}
        />
      </View>
      <Text variant="subheadline" color="textMuted">
        Scroll up: the large title rides with the content and fades under the bar, then the inline
        title fades in. Pull down past the top and it grows a touch.
      </Text>
      {sampleMeals.map((meal) => (
        <Card key={meal.name}>
          <Text variant="headline">{meal.name}</Text>
          <Text variant="subheadline" color="textMuted">
            {`${meal.time} · ${meal.grams} g fibre`}
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
