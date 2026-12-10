import { fixedColors, radius, withAlpha } from '@fibermax/design-system';
import type { ImageSourcePropType } from 'react-native';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { lensMeasure } from './today-scene.constants';

export type StickerPose = { x: number; y: number; d: number; r: number; bw: number };
export type StickerLeg = {
  from: StickerPose;
  to: StickerPose;
  arc: number;
  curve: 'lift' | 'swing';
};

type LensStickerProps = {
  source: ImageSourcePropType;
  circle: readonly [number, number, number];
  leg: SharedValue<StickerLeg | null>;
  progress: SharedValue<number>;
};

const BOX = 100;
const SHADOW = 0.3;

function liftCurve(t: number): number {
  'worklet';
  return 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
}

function swingCurve(t: number): number {
  'worklet';
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

function mixed(from: number, to: number, k: number): number {
  'worklet';
  return from + (to - from) * k;
}

const SHADOW_INK = withAlpha(fixedColors.black, SHADOW);

export function LensSticker({ source, circle, leg, progress }: LensStickerProps) {
  const [cx, cy, share] = circle;
  const image = lensMeasure.image;
  const across = share * 2 * image;
  const zoom = BOX / across;
  const style = useAnimatedStyle(() => {
    const step = leg.get();
    if (!step) return { opacity: 0 };
    const t = progress.get();
    const k = step.curve === 'lift' ? liftCurve(t) : swingCurve(t);
    const d = mixed(step.from.d, step.to.d, k);
    const scale = d / BOX;
    const ring = mixed(step.from.bw, step.to.bw, k) / scale;
    return {
      opacity: 1,
      boxShadow: [
        { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: ring, color: fixedColors.white },
        {
          offsetX: 0,
          offsetY: ring * 2,
          blurRadius: ring * 4,
          color: SHADOW_INK,
        },
      ],
      transform: [
        { translateX: mixed(step.from.x, step.to.x, k) - BOX / 2 },
        {
          translateY: mixed(step.from.y, step.to.y, k) - BOX / 2 - Math.sin(Math.PI * t) * step.arc,
        },
        { rotate: `${mixed(step.from.r, step.to.r, k)}deg` },
        { scale },
      ],
    };
  });
  return (
    <Animated.View style={[styles.box, style]}>
      <View style={styles.clip}>
        <Image
          source={source}
          style={{
            position: 'absolute',
            width: image * zoom,
            height: image * zoom,
            left: BOX / 2 - cx * image * zoom,
            top: BOX / 2 - cy * image * zoom,
          }}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: BOX,
    height: BOX,
    borderRadius: radius.full,
  },
  clip: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
});
