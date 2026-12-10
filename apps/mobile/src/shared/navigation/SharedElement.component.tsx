import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { sharedElementTransition } from './navigation.motion';

type SharedElementProps = {
  tag: string;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export function SharedElement({ tag, style, children }: SharedElementProps) {
  return (
    <Animated.View
      sharedTransitionTag={tag}
      sharedTransitionStyle={sharedElementTransition}
      style={style}
    >
      {children}
    </Animated.View>
  );
}
