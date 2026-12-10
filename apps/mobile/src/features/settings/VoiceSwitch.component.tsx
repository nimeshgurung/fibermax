import {
  Pressable,
  fixedColors,
  hapticForInteraction,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

type VoiceSwitchProps = {
  value: boolean;
  onChange: (value: boolean) => void;
  accessibilityLabel: string;
  accessibilityHint?: string;
};

const TRACK_WIDTH = 51;
const TRACK_HEIGHT = 31;
const KNOB = 27;
const KNOB_STRETCHED = 33;
const KNOB_INSET = 2;
const TRAVEL = 20;
const TRAVEL_STRETCHED = 14;

function useSwitchMotion(value: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const on = useSharedValue(value ? 1 : 0);
  const track = useSharedValue(value ? 1 : 0);
  const held = useSharedValue(0);
  useEffect(() => {
    on.set(withTiming(value ? 1 : 0, timingConfig('emphasized', { easing: 'knob', reduceMotion })));
    track.set(
      withTiming(value ? 1 : 0, timingConfig('standard', { easing: 'cssEase', reduceMotion })),
    );
  }, [on, track, value, reduceMotion]);
  const hold = (down: boolean) => {
    held.set(
      withTiming(down ? 1 : 0, timingConfig('stretch', { easing: 'stretch', reduceMotion })),
    );
  };
  return { on, track, held, hold };
}

export function VoiceSwitch({
  value,
  onChange,
  accessibilityLabel,
  accessibilityHint,
}: VoiceSwitchProps) {
  const { color } = useTheme();
  const motion = useSwitchMotion(value);
  const off = withAlpha(color.ink, 0.14);
  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(motion.track.get(), [0, 1], [off, color.deep]),
  }));
  const knobStyle = useAnimatedStyle(() => {
    const travel = interpolate(motion.held.get(), [0, 1], [TRAVEL, TRAVEL_STRETCHED]);
    return {
      width: interpolate(motion.held.get(), [0, 1], [KNOB, KNOB_STRETCHED]),
      transform: [{ translateX: motion.on.get() * travel }],
    };
  });
  return (
    <Pressable
      feedback="none"
      haptic={hapticForInteraction.toggle}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ checked: value }}
      onPressIn={() => {
        motion.hold(true);
      }}
      onPressOut={() => {
        motion.hold(false);
      }}
      onPress={() => {
        onChange(!value);
      }}
    >
      <Animated.View
        style={[{ width: TRACK_WIDTH, height: TRACK_HEIGHT, borderRadius: 16 }, trackStyle]}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              left: KNOB_INSET,
              top: KNOB_INSET,
              height: KNOB,
              borderRadius: 14,
              backgroundColor: fixedColors.white,
              boxShadow: [
                {
                  offsetX: 0,
                  offsetY: 3,
                  blurRadius: 8,
                  color: withAlpha(fixedColors.black, 0.15),
                },
                {
                  offsetX: 0,
                  offsetY: 1,
                  blurRadius: 1,
                  color: withAlpha(fixedColors.black, 0.14),
                },
              ],
            },
            knobStyle,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}
