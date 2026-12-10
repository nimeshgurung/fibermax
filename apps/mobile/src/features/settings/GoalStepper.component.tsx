import {
  Icon,
  Pressable,
  Text,
  duration,
  hapticForInteraction,
  timingConfig,
  useTheme,
} from '@fibermax/design-system';
import type { IconName } from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { settingsPaint } from './settings.styles';
import { usePop } from './usePop.hook';

type GoalStepperProps = {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

const VALUE_MIN_WIDTH = 52;
const PILL_HEIGHT = 34;
const BUTTON_WIDTH = 46;
const DIVIDER_HEIGHT = 18;
const DISABLED_OPACITY = 0.28;
const GLYPH_SCALE = 15 / 16;
const VALUE_PEAK = 1.18;

type StepProps = {
  icon: IconName;
  label: string;
  enabled: boolean;
  onPress: () => void;
};

function StepButton({ icon, label, enabled, onPress }: StepProps) {
  const paint = settingsPaint(useTheme());
  const opacity = useSharedValue(enabled ? 1 : DISABLED_OPACITY);
  useEffect(() => {
    opacity.set(withTiming(enabled ? 1 : DISABLED_OPACITY, timingConfig('brief')));
  }, [enabled, opacity]);
  const fade = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  return (
    <Pressable
      feedback="none"
      haptic={hapticForInteraction.selectionChange}
      disabled={!enabled}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: BUTTON_WIDTH,
        height: PILL_HEIGHT,
        borderRadius: PILL_HEIGHT / 2,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: pressed ? paint.trackPressed : undefined,
      })}
    >
      <Animated.View style={[{ transform: [{ scale: GLYPH_SCALE }] }, fade]}>
        <Icon name={icon} size="sm" color="text" />
      </Animated.View>
    </Pressable>
  );
}

export function GoalStepper({ value, min, max, onChange }: GoalStepperProps) {
  const paint = settingsPaint(useTheme());
  const { style: popStyle, pop } = usePop(VALUE_PEAK, duration.pop);
  const step = (delta: number) => {
    const next = Math.min(max, Math.max(min, value + delta));
    if (next === value) return;
    onChange(next);
    pop();
  };
  return (
    <>
      <Animated.View style={[{ minWidth: VALUE_MIN_WIDTH, alignItems: 'flex-end' }, popStyle]}>
        <Text variant="stepValue" color="deep" accessibilityLiveRegion="polite">
          {`${value} g`}
        </Text>
      </Animated.View>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          height: PILL_HEIGHT,
          borderRadius: PILL_HEIGHT / 2,
          backgroundColor: paint.track,
        }}
      >
        <StepButton
          icon="minus"
          label="Lower daily goal"
          enabled={value > min}
          onPress={() => {
            step(-1);
          }}
        />
        <View style={{ width: 1, height: DIVIDER_HEIGHT, backgroundColor: paint.divider }} />
        <StepButton
          icon="plus"
          label="Raise daily goal"
          enabled={value < max}
          onPress={() => {
            step(1);
          }}
        />
      </View>
    </>
  );
}
