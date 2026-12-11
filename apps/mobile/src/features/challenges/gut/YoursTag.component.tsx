import { Text, radius, withAlpha } from '@fibermax/design-system';
import Animated, { FadeOut, ZoomIn } from 'react-native-reanimated';
import { useChallengeInk } from '../kit/useChallengeInk.hook';

export function YoursTag({ x, y }: { x: number; y: number }) {
  const ink = useChallengeInk();
  return (
    <Animated.View
      pointerEvents="none"
      entering={ZoomIn.springify().damping(12)}
      exiting={FadeOut.duration(400)}
      style={{
        position: 'absolute',
        zIndex: 5,
        left: x - 30,
        top: y - 12,
        width: 60,
        alignItems: 'center',
      }}
    >
      <Animated.View
        style={{
          paddingVertical: 6,
          paddingHorizontal: 10,
          borderRadius: radius.full,
          backgroundColor: ink.deep,
          boxShadow: [{ offsetX: 0, offsetY: 6, blurRadius: 14, color: withAlpha(ink.deep, 0.35) }],
        }}
      >
        <Text variant="caption1" emphasized ink={ink.white} size={12.5} leading={13}>
          Yours
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
