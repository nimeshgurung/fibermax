import {
  Text,
  fixedColors,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

type SceneBubbleProps = {
  text: string;
  bottom: SharedValue<number>;
  width: number;
};

const BUBBLE = {
  maxWidth: 346,
  padY: 11,
  padX: 15,
  radius: 18,
  tail: 14,
  tailRadius: 3,
  tailDrop: 6,
} as const;
const SHADOW = { y: 8, blur: 22, alpha: 0.12 } as const;

export function SceneBubble({ text, bottom, width }: SceneBubbleProps) {
  const { color } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const shown = useSharedValue(text ? 1 : 0);

  useEffect(() => {
    shown.set(
      withTiming(text ? 1 : 0, timingConfig('standard', { easing: 'cssEase', reduceMotion })),
    );
  }, [reduceMotion, shown, text]);

  const placeStyle = useAnimatedStyle(() => ({
    opacity: shown.get(),
    transform: [{ translateY: bottom.get() }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[{ position: 'absolute', left: 0, top: 0, width, height: 0 }, placeStyle]}
    >
      <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, alignItems: 'center' }}>
        <View
          style={{
            maxWidth: BUBBLE.maxWidth,
            paddingVertical: BUBBLE.padY,
            paddingHorizontal: BUBBLE.padX,
            borderRadius: BUBBLE.radius,
            backgroundColor: color.surfaceRaised,
            boxShadow: [
              {
                offsetX: 0,
                offsetY: SHADOW.y,
                blurRadius: SHADOW.blur,
                color: withAlpha(fixedColors.plumShadow, SHADOW.alpha),
              },
            ],
          }}
        >
          <View
            style={{
              position: 'absolute',
              left: '50%',
              bottom: -BUBBLE.tailDrop,
              width: BUBBLE.tail,
              height: BUBBLE.tail,
              marginLeft: -BUBBLE.tail / 2,
              borderRadius: BUBBLE.tailRadius,
              backgroundColor: color.surfaceRaised,
              transform: [{ rotate: '45deg' }],
            }}
          />
          <Text variant="sceneBubble" color="text" align="center">
            {text}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}
