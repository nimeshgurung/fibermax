import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { Pressable, Text } from '../../primitives';
import { useTheme } from '../../theme';
import { controlHeight, space } from '../../tokens';
import { weekStripMeasure } from './week-strip.constants';

type MonthToggleProps = {
  title: string;
  expanded: boolean;
  onToggle: () => void;
};

const POINTING_DOWN = 45;
const HALF_TURN = 180;

export function MonthToggle({ title, expanded, onToggle }: MonthToggleProps) {
  const theme = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const turn = useSharedValue(expanded ? 1 : 0);
  const { chevron, stroke } = weekStripMeasure;

  useEffect(() => {
    turn.set(withTiming(expanded ? 1 : 0, timingConfig('standard', { reduceMotion })));
  }, [expanded, reduceMotion, turn]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: ((turn.get() * 2 - 1) * chevron) / 3 },
      { rotate: `${POINTING_DOWN + turn.get() * HALF_TURN}deg` },
    ],
  }));

  return (
    <Pressable
      haptic="selection"
      accessibilityLabel={title}
      accessibilityHint={expanded ? 'Shows one week' : 'Shows the whole month'}
      accessibilityState={{ expanded }}
      onPress={onToggle}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        gap: space.sm,
        minHeight: controlHeight.compact,
      }}
    >
      <Text variant="subheadline" emphasized>
        {title}
      </Text>
      <Animated.View
        style={[
          {
            width: chevron,
            height: chevron,
            borderRightWidth: stroke,
            borderBottomWidth: stroke,
            borderColor: theme.color.text,
          },
          chevronStyle,
        ]}
      />
    </Pressable>
  );
}
