import {
  FoodChip,
  Text,
  foodSwatch,
  radius,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
} from '@fibermax/design-system';
import type { Rect } from '@fibermax/design-system';
import type { TallyFood } from '@fibermax/api-contract';
import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import type { LayoutRectangle } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { foodGroupFamily } from '../onboarding.constants';
import { liftMotion } from './lift.motion';

type LiftedChipProps = {
  food: TallyFood;
  index: number;
  from: Rect | undefined;
  launched: boolean;
  onLanded: (index: number) => void;
};

function startOffset(from: Rect, resting: LayoutRectangle) {
  return {
    dx: from.x + from.width / 2 - (resting.x + resting.width / 2),
    dy: from.y + from.height / 2 - (resting.y + resting.height / 2),
    scale: Math.max(liftMotion.minStartScale, from.height / Math.max(1, resting.height)),
  };
}

export function LiftedChip({ food, index, from, launched, onLanded }: LiftedChipProps) {
  const theme = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const family = foodGroupFamily[food.group];
  const swatch = foodSwatch(theme.family, family);
  const restTilt = liftMotion.restTilt[index % liftMotion.restTilt.length] ?? 0;
  const progress = useSharedValue(0);
  const start = useSharedValue({ dx: 0, dy: 0, scale: 1 });
  const shown = useSharedValue(0);
  const restingRef = useRef<LayoutRectangle | null>(null);
  const flownRef = useRef(false);

  useEffect(() => {
    if (!launched || flownRef.current) return;
    flownRef.current = true;
    const resting = restingRef.current;
    if (from && resting) start.set(startOffset(from, resting));
    shown.set(1);
    progress.set(
      withTiming(
        1,
        timingConfig(liftMotion.length, { easing: 'overshoot', reduceMotion }),
        (done) => {
          if (done) scheduleOnRN(onLanded, index);
        },
      ),
    );
  }, [from, index, launched, onLanded, progress, reduceMotion, shown, start]);

  const chipStyle = useAnimatedStyle(() => {
    const t = progress.get();
    const { dx, dy, scale } = start.get();
    const arc = Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * liftMotion.arcHeight;
    return {
      opacity: shown.get(),
      transform: [
        { translateX: dx * (1 - t) },
        { translateY: dy * (1 - t) - arc },
        { scale: interpolate(t, [0, 1], [scale, 1]) },
        { rotate: `${interpolate(t, [0, 1], [liftMotion.liftTilt, restTilt])}deg` },
      ],
    };
  });
  const wordStyle = useAnimatedStyle(() => ({
    opacity: interpolate(progress.get(), liftMotion.wordFade, [1, 0], 'clamp'),
  }));

  return (
    <Animated.View
      onLayout={({ nativeEvent: { layout } }) => {
        restingRef.current ??= layout;
      }}
      style={[{ alignSelf: 'center' }, chipStyle]}
    >
      <FoodChip name={food.label} family={family} grams={food.grams} />
      <Animated.View
        style={[
          {
            position: 'absolute',
            inset: 0,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: radius.full,
            backgroundColor: swatch.chip,
            pointerEvents: 'none',
          },
          wordStyle,
        ]}
      >
        <View>
          <Text variant="subheadline" emphasized ink={swatch.onChip} numberOfLines={1}>
            {food.words}
          </Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}
