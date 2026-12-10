import { Pressable as NativePressable } from 'react-native';
import type { PressableProps as NativePressableProps, StyleProp, ViewStyle } from 'react-native';

export type PressableProps = Omit<NativePressableProps, 'style'> & {
  style?: StyleProp<ViewStyle>;
};

const PRESSED_OPACITY = 0.7;

export function Pressable({ style, ...rest }: PressableProps) {
  return (
    <NativePressable
      {...rest}
      style={({ pressed }) => [style, pressed ? { opacity: PRESSED_OPACITY } : null]}
    />
  );
}
