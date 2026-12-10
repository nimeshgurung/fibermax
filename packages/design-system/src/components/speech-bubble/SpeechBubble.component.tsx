import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { timingConfig } from '../../motion';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { cornerCurve, radius, space } from '../../tokens';
import { elevationShadow } from '../elevation-shadow';

type SpeechBubbleProps = {
  text: string;
  visible?: boolean;
};

const TAIL = space.md;

export function SpeechBubble({ text, visible = true }: SpeechBubbleProps) {
  const theme = useTheme();
  const shown = visible && text.length > 0;
  const opacity = useSharedValue(shown ? 1 : 0);
  const fadeStyle = useAnimatedStyle(() => ({ opacity: opacity.get() }));

  useEffect(() => {
    opacity.set(withTiming(shown ? 1 : 0, timingConfig('standard')));
  }, [opacity, shown]);

  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      accessibilityElementsHidden={!shown}
      importantForAccessibility={shown ? 'auto' : 'no-hide-descendants'}
      style={[{ alignItems: 'center', pointerEvents: 'none' }, fadeStyle]}
    >
      <View
        style={{
          paddingVertical: space.md,
          paddingHorizontal: space.lg,
          borderRadius: radius.lg,
          borderCurve: cornerCurve,
          backgroundColor: theme.color.surfaceRaised,
          boxShadow: elevationShadow('floating', theme),
        }}
      >
        <Text variant="subheadline" emphasized align="center">
          {text}
        </Text>
      </View>
      <View
        style={{
          width: TAIL,
          height: TAIL,
          marginTop: -TAIL / 2,
          borderRadius: radius.xs,
          backgroundColor: theme.color.surfaceRaised,
          transform: [{ rotate: '45deg' }],
        }}
      />
    </Animated.View>
  );
}
