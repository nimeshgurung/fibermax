import { Text, cornerCurve } from '@fibermax/design-system';
import { View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { useChallengeInk } from './useChallengeInk.hook';
import { useBumpOn } from './usePop.hook';

type SayBubbleProps = {
  text: string;
  tail?: 'left' | 'bottom';
  style?: StyleProp<ViewStyle>;
  single?: boolean;
};

const TAIL = 14;

export function SayBubble({ text, tail = 'left', style, single = false }: SayBubbleProps) {
  const ink = useChallengeInk();
  const bump = useBumpOn(text, 1.04);
  const tailSpot: ViewStyle =
    tail === 'left'
      ? { left: -5, top: '50%', marginTop: -TAIL / 2 }
      : { bottom: -6, left: '50%', marginLeft: -TAIL / 2 };
  return (
    <Animated.View
      accessibilityLiveRegion="polite"
      style={[
        {
          paddingVertical: 12,
          paddingHorizontal: 15,
          borderRadius: 18,
          borderCurve: cornerCurve,
          backgroundColor: ink.white,
          boxShadow: [{ offsetX: 0, offsetY: 8, blurRadius: 22, color: ink.shadow(0.12) }],
        },
        bump,
        style,
      ]}
    >
      <View
        style={[
          {
            position: 'absolute',
            width: TAIL,
            height: TAIL,
            borderRadius: 3,
            backgroundColor: ink.white,
            transform: [{ rotate: '45deg' }],
          },
          tailSpot,
        ]}
      />
      <Text variant="headline" size={15} leading={19.5} numberOfLines={single ? 1 : undefined}>
        {text}
      </Text>
    </Animated.View>
  );
}
