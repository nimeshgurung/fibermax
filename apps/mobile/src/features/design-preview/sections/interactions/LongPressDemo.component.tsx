import {
  controlHeight,
  countWithUnit,
  layout,
  longPressTiming,
  Pressable,
  radius,
  space,
  Text,
  useLongPress,
  useTheme,
} from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { DemoBlock, SpecRows } from './DemoBlock.component';

export function LongPressDemo() {
  const { color } = useTheme();
  const [saved, setSaved] = useState(false);
  const [pressableHolds, setPressableHolds] = useState(0);
  const longPress = useLongPress({
    onLongPress: () => {
      setSaved((current) => !current);
    },
  });

  return (
    <DemoBlock
      title="Long press"
      caption="Hold for half a second without moving more than 10 pt. A medium tap confirms it."
    >
      <SpecRows rows={longPressTiming} />
      <GestureDetector gesture={longPress}>
        <View
          accessible
          accessibilityRole="button"
          accessibilityLabel="Hold to save this meal"
          style={{
            padding: layout.cardPadding,
            gap: space.xxs,
            borderRadius: radius.lg,
            borderCurve: 'continuous',
            backgroundColor: saved ? color.primary : color.surfaceRaised,
          }}
        >
          <Text variant="headline">{saved ? 'Saved to favourites' : 'Hold to save'}</Text>
          <Text variant="subheadline" color="textMuted">
            Gesture handler long press
          </Text>
        </View>
      </GestureDetector>
      <Pressable
        feedback="card"
        onLongPress={() => {
          setPressableHolds((count) => count + 1);
        }}
        style={{
          height: controlHeight.large,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: radius.lg,
          borderCurve: 'continuous',
          backgroundColor: color.surfaceRaised,
        }}
      >
        <Text variant="subheadline">{`Pressable long press: held ${countWithUnit(pressableHolds, 'times')}`}</Text>
      </Pressable>
    </DemoBlock>
  );
}
