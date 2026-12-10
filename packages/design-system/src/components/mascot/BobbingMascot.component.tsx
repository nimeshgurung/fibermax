import { useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { useTheme } from '../../theme';
import { ambientDuration } from '../../tokens';
import { MascotArt } from './MascotArt.component';
import { mascotPoseArt, mascotPoseLabel } from './mascot-art.data';
import { furSaturation, mascotTint } from './mascot-tint.utils';
import type { MascotPose } from './mascot.types';

export type BobbingMascotProps = {
  pose?: MascotPose;
  dimension: number;
  vigour: number;
  saturation?: number;
};

const BOB_SQUEEZE = 0.015;
const BOB_STRETCH = 0.025;
const BOB_ORIGIN = '50% 94%';

function useBob() {
  const reduceMotion = usePrefersReducedMotion();
  const phase = useSharedValue(0);
  useEffect(() => {
    if (reduceMotion) return;
    phase.set(
      withRepeat(
        withTiming(1, timingConfig(ambientDuration.sway / 2, { easing: 'cssEaseInOut' })),
        -1,
        true,
      ),
    );
    return () => {
      cancelAnimation(phase);
    };
  }, [phase, reduceMotion]);
  return useAnimatedStyle(() => ({
    transform: [
      { scaleX: 1 - BOB_SQUEEZE * phase.get() },
      { scaleY: 1 + BOB_STRETCH * phase.get() },
    ],
  }));
}

export function BobbingMascot({ pose = 'joy', dimension, vigour, saturation }: BobbingMascotProps) {
  const theme = useTheme();
  const tint = useMemo(() => mascotTint(theme.palette), [theme.palette]);
  const bobStyle = useBob();
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={mascotPoseLabel[pose]}
      style={{ width: dimension, height: dimension }}
    >
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: BOB_ORIGIN }, bobStyle]}>
        <MascotArt source={mascotPoseArt[pose]} matrix={tint.grey} dimension={dimension} sRGB />
        <View style={[StyleSheet.absoluteFill, { opacity: saturation ?? furSaturation(vigour) }]}>
          <MascotArt source={mascotPoseArt[pose]} matrix={tint.colour} dimension={dimension} sRGB />
        </View>
      </Animated.View>
    </View>
  );
}
