import {
  Pressable,
  Text,
  cornerCurve,
  hapticForInteraction,
  radius,
  size,
  space,
  springConfig,
  usePrefersReducedMotion,
  useTheme,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type PaceTileProps = {
  name: string;
  perWeek: number;
  weeks: string;
  goalGrams: number;
  selected: boolean;
  onSelect: () => void;
};

const SELECTED_SCALE = 1.05;
const DOT = space.sm + space.xxxs;

export function PaceTile({ name, perWeek, weeks, goalGrams, selected, onSelect }: PaceTileProps) {
  const { color } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const scale = useSharedValue(selected ? SELECTED_SCALE : 1);
  const scaleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  const ink = selected ? 'onPrimaryStrong' : 'text';

  useEffect(() => {
    scale.set(withSpring(selected ? SELECTED_SCALE : 1, springConfig('bouncy', { reduceMotion })));
  }, [reduceMotion, scale, selected]);

  return (
    <Animated.View style={[{ flex: 1 }, scaleStyle]}>
      <Pressable
        feedback="card"
        haptic={hapticForInteraction.selectionChange}
        accessibilityRole="radio"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={`${name}: ${perWeek} a week, ${weeks} to ${goalGrams} g`}
        onPress={onSelect}
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          gap: space.xxs,
          paddingVertical: space.xl,
          paddingHorizontal: space.sm,
          borderRadius: radius.xl,
          borderCurve: cornerCurve,
          borderWidth: size.hairline,
          borderColor: selected ? color.primaryStrong : color.outline,
          backgroundColor: selected ? color.primaryStrong : color.surfaceVariant,
        }}
      >
        <View style={{ flexDirection: 'row', gap: space.xxs, marginBottom: space.xs }}>
          {Array.from({ length: perWeek }, (_, dot) => (
            <View
              key={dot}
              style={{
                width: DOT,
                height: DOT,
                borderRadius: radius.full,
                backgroundColor: selected ? color.onPrimaryStrong : color.primaryStrong,
              }}
            />
          ))}
        </View>
        <Text variant="headline" color={ink} align="center">
          {name}
        </Text>
        <Text variant="footnote" emphasized color={ink} align="center">
          {`${perWeek} a week`}
        </Text>
        <Text variant="caption1" color={selected ? 'onPrimaryStrong' : 'textMuted'} align="center">
          {`${weeks}\nto ${goalGrams} g`}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
