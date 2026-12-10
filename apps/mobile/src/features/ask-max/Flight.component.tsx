import { Text, timingConfig, usePrefersReducedMotion, useTheme } from '@fibermax/design-system';
import { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { FlightRect } from './usePill.hook';

const TARGET_Y = 28;
const ARC = 18;
const END_SCALE = 0.22;

const smooth = (value: number) => {
  'worklet';
  return value * value * (3 - 2 * value);
};

const between = (from: number, to: number, value: number) => {
  'worklet';
  const clamped = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return clamped * clamped * (3 - 2 * clamped);
};

export function useFlight() {
  const reduceMotion = usePrefersReducedMotion();
  const { width } = useWindowDimensions();
  const [flying, setFlying] = useState<{ text: string; rect: FlightRect } | null>(null);
  const progress = useSharedValue(0);
  const fly = (text: string, rect: FlightRect) =>
    new Promise<void>((resolve) => {
      progress.set(0);
      setFlying({ text, rect });
      const done = () => {
        setFlying(null);
        resolve();
      };
      progress.set(
        withTiming(
          1,
          { ...timingConfig('flight', { reduceMotion }), easing: Easing.linear },
          () => {
            'worklet';
            scheduleOnRN(done);
          },
        ),
      );
    });
  const dx = flying ? width / 2 - (flying.rect.x + flying.rect.width / 2) : 0;
  const dy = flying ? TARGET_Y - (flying.rect.y + flying.rect.height / 2) : 0;
  const style = useAnimatedStyle(() => {
    const time = progress.get();
    const eased = smooth(time);
    return {
      opacity: 1 - between(0.5, 0.95, time),
      transform: [
        { translateX: dx * eased },
        { translateY: dy * eased - Math.sin(Math.PI * time) * ARC },
        { scale: 1 + (END_SCALE - 1) * eased },
      ],
    };
  });
  return { flying, fly, style };
}

export function FlightText({ flight }: { flight: ReturnType<typeof useFlight> }) {
  const { color } = useTheme();
  if (!flight.flying) return null;
  const { rect, text } = flight.flying;
  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: 'absolute', left: rect.x, top: rect.y, width: rect.width }, flight.style]}
    >
      <Text variant="spokenQuestion" ink={color.ink}>
        {text}
      </Text>
    </Animated.View>
  );
}
