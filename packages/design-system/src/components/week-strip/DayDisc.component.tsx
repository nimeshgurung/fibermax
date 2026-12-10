import { View } from 'react-native';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { radius, space } from '../../tokens';
import { dayDiscLook } from './day-disc.utils';
import type { DayDiscState } from './day-disc.utils';
import { weekStripMeasure } from './week-strip.constants';

type DayDiscProps = DayDiscState & {
  onSelect: (date: Date) => void;
};

export function DayDisc({ onSelect, ...state }: DayDiscProps) {
  const theme = useTheme();
  const look = dayDiscLook(theme, state);
  return (
    <Pressable
      feedback="icon"
      haptic="selection"
      disabled={state.tense === 'future'}
      accessibilityState={{ selected: state.selected }}
      accessibilityLabel={look.label}
      onPress={() => {
        onSelect(state.date);
      }}
      style={{ alignItems: 'center', gap: space.xxs, opacity: look.opacity }}
    >
      <View
        style={{
          width: weekStripMeasure.disc,
          height: weekStripMeasure.disc,
          borderRadius: radius.full,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: look.fill,
          borderWidth: look.dashedBorder,
          borderStyle: 'dashed',
          borderColor: look.dashColour,
          boxShadow: look.ring,
        }}
      >
        <Text variant="footnote" emphasized tabularNumbers color={look.numberRole}>
          {state.date.getDate()}
        </Text>
      </View>
      <View
        style={{
          width: weekStripMeasure.todayDot,
          height: weekStripMeasure.todayDot,
          borderRadius: radius.full,
          backgroundColor: look.todayDot,
        }}
      />
    </Pressable>
  );
}
