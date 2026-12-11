import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { hapticForInteraction } from '../../interactions';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { cornerCurve, fixedColors } from '../../tokens';
import { TickMark } from '../reward-marks';
import { checkboxGeometry } from './checkbox.constants';
import { useCheckboxMotion } from './useCheckboxMotion.hook';

export type CheckboxProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  accessibilityLabel: string;
  tint?: string;
  disabled?: boolean;
  accessibilityHint?: string;
};

export function Checkbox({
  value,
  onValueChange,
  accessibilityLabel,
  tint,
  disabled = false,
  accessibilityHint,
}: CheckboxProps) {
  const { color } = useTheme();
  const motion = useCheckboxMotion(value);
  const fill = disabled ? color.textDisabled : (tint ?? color.primaryStrong);
  const tick = tint || disabled ? fixedColors.white : color.onPrimaryStrong;
  return (
    <Pressable
      feedback="none"
      haptic={hapticForInteraction.toggle}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ checked: value, disabled }}
      onPressIn={() => {
        motion.press(true);
      }}
      onPressOut={() => {
        motion.press(false);
      }}
      onPress={() => {
        onValueChange(!value);
      }}
      style={{
        width: checkboxGeometry.target,
        height: checkboxGeometry.target,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View
        style={[
          {
            width: checkboxGeometry.box,
            height: checkboxGeometry.box,
            borderRadius: checkboxGeometry.corner,
            borderCurve: cornerCurve,
            borderWidth: checkboxGeometry.outline,
            borderColor: disabled ? color.textDisabled : color.textMuted,
          },
          motion.boxStyle,
        ]}
      >
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            {
              margin: -checkboxGeometry.outline,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: checkboxGeometry.corner,
              borderCurve: cornerCurve,
              backgroundColor: fill,
            },
            motion.fillStyle,
          ]}
        >
          <TickMark
            size={checkboxGeometry.tick}
            colour={tick}
            strokeWidth={checkboxGeometry.tickStroke}
            variant="set"
          />
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}
