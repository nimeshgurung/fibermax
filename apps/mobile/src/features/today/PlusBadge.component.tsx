import { Text, useTheme } from '@fibermax/design-system';
import { smoothstep } from '@fibermax/design-system';
import type { Rect } from '@fibermax/design-system';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

type PlusBadgeProps = {
  grams: number;
  from: { x: number; y: number };
  to: Rect;
  progress: SharedValue<number>;
  ink?: string;
};

const RISE = 26;
const NUMBER_INSET = 14;
const NUMBER_DROP = 6;

export function PlusBadge({ grams, from, to, progress, ink }: PlusBadgeProps) {
  const { color } = useTheme();
  const style = useAnimatedStyle(() => {
    const t = progress.get();
    const travel = smoothstep(0.45, 1, t);
    const startY = from.y - RISE * smoothstep(0, 0.4, t);
    const x = from.x + (to.x + to.width / 2 - NUMBER_INSET - from.x) * travel;
    const y = startY + (to.y + NUMBER_DROP - startY) * travel;
    const grow = 0.4 + 0.6 * smoothstep(0, 0.18, t);
    const shrink = 1 - 0.4 * smoothstep(0.8, 1, t);
    return {
      opacity: 1 - smoothstep(0.88, 1, t),
      transform: [{ translateX: x }, { translateY: y }, { scale: grow * shrink }],
    };
  });
  return (
    <Animated.View style={[{ position: 'absolute', left: 0, top: 0 }, style]}>
      <Text variant="title2" emphasized ink={ink ?? color.deep} accessibilityElementsHidden>
        {grams ? `+${grams} g` : '+0'}
      </Text>
    </Animated.View>
  );
}
