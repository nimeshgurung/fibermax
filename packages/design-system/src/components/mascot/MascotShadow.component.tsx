import { BlurMask, Canvas, Oval } from '@shopify/react-native-skia';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';
import { sceneColors, withAlpha } from '../../tokens';

type MascotShadowProps = {
  dimension: number;
  style: AnimatedStyle<ViewStyle>;
};

const OPACITY = 0.2;
const BLUR = 5;
const BLEED = BLUR * 3;
const WIDTH_SHARE = 0.52;
const HEIGHT_SHARE = 0.08;

const styles = StyleSheet.create({
  frame: { position: 'absolute', left: '24%', right: '24%', bottom: '1%', height: '8%' },
  bleed: { position: 'absolute', left: -BLEED, right: -BLEED, top: -BLEED, bottom: -BLEED },
});

export function MascotShadow({ dimension, style }: MascotShadowProps) {
  return (
    <Animated.View style={[styles.frame, { pointerEvents: 'none' }, style]}>
      <Canvas style={styles.bleed}>
        <Oval
          x={BLEED}
          y={BLEED}
          width={dimension * WIDTH_SHARE}
          height={dimension * HEIGHT_SHARE}
          color={withAlpha(sceneColors.mascotShadow, OPACITY)}
        >
          <BlurMask blur={BLUR} style="normal" />
        </Oval>
      </Canvas>
    </Animated.View>
  );
}
