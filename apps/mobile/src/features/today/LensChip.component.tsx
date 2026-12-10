import {
  Text,
  fixedColors,
  radius,
  timingConfig,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import type { ComponentRef } from 'react';
import type { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type ViewHandle = ComponentRef<typeof View>;

type LensChipProps = {
  label: string;
  fill: string;
  at: { x: number; y: number };
  hidden: boolean;
  onSize: (width: number, height: number) => void;
  onRef: (view: ViewHandle | null) => void;
};

const POP_FROM = 0.5;
const FADE = 200;
const POP = 350;
const TRAVEL = 500;
const SHADOW = 0.24;

export function LensChip({ label, fill, at, hidden, onSize, onRef }: LensChipProps) {
  const theme = useTheme();
  const shown = useSharedValue(0);
  const grow = useSharedValue(POP_FROM);
  const x = useSharedValue(at.x);
  const y = useSharedValue(at.y);
  useEffect(() => {
    shown.set(withTiming(1, timingConfig(FADE, { easing: 'cssEase' })));
    grow.set(withTiming(1, timingConfig(POP, { easing: 'snap' })));
  }, [grow, shown]);
  useEffect(() => {
    x.set(withTiming(at.x, timingConfig(TRAVEL, { easing: 'arrive' })));
    y.set(withTiming(at.y, timingConfig(TRAVEL, { easing: 'arrive' })));
  }, [at.x, at.y, x, y]);
  const style = useAnimatedStyle(() => ({
    opacity: hidden ? 0 : shown.get(),
    transform: [
      { translateX: x.get() },
      { translateY: y.get() },
      { translateX: '-50%' },
      { translateY: '-50%' },
      { scale: grow.get() },
    ],
  }));
  return (
    <Animated.View
      ref={onRef}
      collapsable={false}
      onLayout={(event) => {
        onSize(event.nativeEvent.layout.width, event.nativeEvent.layout.height);
      }}
      style={[
        {
          position: 'absolute',
          left: 0,
          top: 0,
          paddingVertical: 9,
          paddingHorizontal: 14,
          borderRadius: radius.full,
          backgroundColor: fill,
          boxShadow: [
            { offsetX: 0, offsetY: 6, blurRadius: 16, color: withAlpha(theme.color.ink, SHADOW) },
          ],
        },
        style,
      ]}
    >
      <Text variant="subheadline" emphasized ink={fixedColors.white} numberOfLines={1}>
        {label}
      </Text>
    </Animated.View>
  );
}
