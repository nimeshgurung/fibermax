import Animated from 'react-native-reanimated';
import { hapticForInteraction } from '../../interactions';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { fixedColors, radius } from '../../tokens';
import { surfaceShadow } from '../surface-shadow';
import { switchGeometry } from './switch.constants';
import { switchAppearance } from './switch.utils';
import { useSwitchMotion } from './useSwitchMotion.hook';

export type SwitchProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel: string;
  disabled?: boolean;
  accessibilityHint?: string;
};

export function Switch({
  value,
  onValueChange,
  accessibilityLabel,
  disabled = false,
  accessibilityHint,
}: SwitchProps) {
  const theme = useTheme();
  const look = switchAppearance(disabled);
  const motion = useSwitchMotion(value, {
    off: theme.color.outline,
    on: theme.color[look.onTrack],
  });
  return (
    <Pressable
      feedback="none"
      haptic={hapticForInteraction.toggle}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ checked: value }}
      onPressIn={() => {
        motion.press(true);
      }}
      onPressOut={() => {
        motion.press(false);
      }}
      onPress={() => {
        onValueChange(!value);
      }}
      style={{ alignSelf: 'flex-start' }}
    >
      <Animated.View
        style={[
          {
            width: switchGeometry.trackWidth,
            height: switchGeometry.trackHeight,
            padding: switchGeometry.knobInset,
            borderRadius: radius.full,
          },
          motion.trackStyle,
        ]}
      >
        <Animated.View
          style={[
            {
              height: switchGeometry.knobSize,
              borderRadius: radius.full,
              backgroundColor: fixedColors.white,
              boxShadow: surfaceShadow(look.knobElevation, theme),
            },
            motion.knobStyle,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}
