import type { ReactNode } from 'react';
import { Pressable as NativePressable } from 'react-native';
import type { PressableProps as NativePressableProps, StyleProp, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { longPressTiming, minimumHitSlop } from '../../interactions';
import type { HapticName, PressFeedback } from '../../interactions';
import { size } from '../../tokens';
import { usePressFeedback } from './usePressFeedback.hook';

export type PressableState = {
  pressed: boolean;
  focused: boolean;
  disabled: boolean;
};

export type PressableProps = Omit<NativePressableProps, 'style' | 'children'> & {
  style?: StyleProp<ViewStyle> | ((state: PressableState) => StyleProp<ViewStyle>);
  children?: ReactNode | ((state: PressableState) => ReactNode);
  feedback?: PressFeedback;
  haptic?: HapticName;
};

const AnimatedPressable = Animated.createAnimatedComponent(NativePressable);

export function Pressable({
  style,
  children,
  feedback = 'button',
  haptic,
  disabled,
  hitSlop,
  delayLongPress = longPressTiming.minDuration,
  accessibilityRole = 'button',
  accessibilityState,
  onPress,
  onPressIn,
  onPressOut,
  onLongPress,
  onFocus,
  onBlur,
  onLayout,
  ...rest
}: PressableProps) {
  const { pressed, focused, measured, animatedStyle, feedbackHandlers } = usePressFeedback(
    { onPress, onPressIn, onPressOut, onLongPress, onFocus, onBlur, onLayout },
    { feedback, haptic },
  );
  const state = { pressed, focused, disabled: disabled === true };
  return (
    <AnimatedPressable
      {...rest}
      {...feedbackHandlers}
      disabled={state.disabled}
      delayLongPress={delayLongPress}
      hitSlop={minimumHitSlop(measured, size.touchTarget, hitSlop)}
      accessibilityRole={accessibilityRole}
      accessibilityState={{ ...accessibilityState, disabled: state.disabled }}
      style={[typeof style === 'function' ? style(state) : style, animatedStyle]}
    >
      {typeof children === 'function' ? children(state) : children}
    </AnimatedPressable>
  );
}
