import { useState } from 'react';
import type { PressableProps as NativePressableProps } from 'react-native';
import { hapticForInteraction, playHaptic, usePressScale } from '../../interactions';
import type { HapticName, PressFeedback } from '../../interactions';
import { size } from '../../tokens';

type PressHandlers = Pick<
  NativePressableProps,
  'onPress' | 'onPressIn' | 'onPressOut' | 'onLongPress' | 'onFocus' | 'onBlur' | 'onLayout'
>;

type PressFeedbackOptions = {
  feedback: PressFeedback;
  haptic: HapticName | undefined;
};

type MeasuredSize = {
  width: number;
  height: number;
};

const UNMEASURED: MeasuredSize = { width: size.touchTarget, height: size.touchTarget };

export function usePressFeedback(
  handlers: PressHandlers,
  { feedback, haptic }: PressFeedbackOptions,
) {
  const [pressed, setPressed] = useState(false);
  const [focused, setFocused] = useState(false);
  const [measured, setMeasured] = useState(UNMEASURED);
  const { animatedStyle, pressIn, pressOut } = usePressScale(feedback);
  const { onLongPress } = handlers;

  const feedbackHandlers: PressHandlers = {
    onPressIn: (event) => {
      setPressed(true);
      pressIn();
      handlers.onPressIn?.(event);
    },
    onPressOut: (event) => {
      setPressed(false);
      pressOut();
      handlers.onPressOut?.(event);
    },
    onPress: (event) => {
      if (haptic) playHaptic(haptic);
      handlers.onPress?.(event);
    },
    onLongPress: onLongPress
      ? (event) => {
          playHaptic(hapticForInteraction.longPress);
          onLongPress(event);
        }
      : undefined,
    onFocus: (event) => {
      setFocused(true);
      handlers.onFocus?.(event);
    },
    onBlur: (event) => {
      setFocused(false);
      handlers.onBlur?.(event);
    },
    onLayout: (event) => {
      const { width, height } = event.nativeEvent.layout;
      setMeasured({ width, height });
      handlers.onLayout?.(event);
    },
  };

  return { pressed, focused, measured, animatedStyle, feedbackHandlers };
}
