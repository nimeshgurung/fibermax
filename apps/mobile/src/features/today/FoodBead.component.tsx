import { Text, fixedColors, radius, useTheme, withAlpha } from '@fibermax/design-system';
import { smoothstep } from '@fibermax/design-system';
import type { Rect } from '@fibermax/design-system';
import { useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { sceneMeasure } from './today-scene.constants';
import { easeInOutQuad, mascotPoint } from './today-scene.utils';

type FoodBeadProps = {
  label: string;
  fill: string;
  from: Rect;
  progress: SharedValue<number>;
  sheetTop: SharedValue<number>;
};

const BEAD = 24;
const SWING = 30;
const LOFT = 90;
const SHADOW = 0.22;
const SHRINK_END = 0.45;
const LABEL_FADE = 1.8;

export function FoodBead({ label, fill, from, progress, sheetTop }: FoodBeadProps) {
  const { width } = useWindowDimensions();
  const theme = useTheme();
  const beadStyle = useAnimatedStyle(() => {
    const t = easeInOutQuad(progress.get());
    const mouth = mascotPoint(sheetTop.get(), width, sceneMeasure.mouthShare);
    const x0 = from.x + from.width / 2;
    const y0 = from.y + from.height / 2;
    const cx = (x0 + mouth.x) / 2 + (x0 < mouth.x ? -SWING : SWING);
    const cy = Math.min(y0, mouth.y) - LOFT;
    const u = 1 - t;
    const x = u * u * x0 + 2 * u * t * cx + t * t * mouth.x;
    const y = u * u * y0 + 2 * u * t * cy + t * t * mouth.y;
    const shrink = smoothstep(0, SHRINK_END, t);
    const w = from.width + (BEAD - from.width) * shrink;
    const h = from.height + (BEAD - from.height) * shrink;
    return {
      width: w,
      height: h,
      transform: [
        { translateX: x - w / 2 },
        { translateY: y - h / 2 },
        { scale: 1 - smoothstep(0.85, 1, t) * 0.5 },
      ],
    };
  });
  const labelStyle = useAnimatedStyle(() => {
    const t = easeInOutQuad(progress.get());
    return { opacity: 1 - Math.min(1, smoothstep(0, SHRINK_END, t) * LABEL_FADE) };
  });
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: 0,
          top: 0,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          borderRadius: radius.full,
          backgroundColor: fill,
          boxShadow: [
            { offsetX: 0, offsetY: 5, blurRadius: 14, color: withAlpha(theme.color.ink, SHADOW) },
          ],
        },
        beadStyle,
      ]}
    >
      <Animated.View style={labelStyle}>
        <Text variant="subheadline" emphasized ink={fixedColors.white} numberOfLines={1}>
          {label}
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
