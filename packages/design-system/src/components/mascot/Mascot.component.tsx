import { useEffect, useImperativeHandle, useMemo } from 'react';
import type { Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { mascotHop, mascotKick, useMascotMotion, useMoodProgress } from '../../motion';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { mascotSize } from '../../tokens';
import { MascotArt } from './MascotArt.component';
import { MascotLids } from './MascotLids.component';
import { MascotShadow } from './MascotShadow.component';
import { preloadMascotArt } from './useMascotImage.hook';
import { useMascotBlink } from './useMascotBlink.hook';
import { mascotPoseArt, mascotPoseLabel } from './mascot-art.data';
import { furSaturation, mascotTint } from './mascot-tint.utils';
import type { MascotHandle, MascotPose, MascotSize } from './mascot.types';

type LidStyle = ReturnType<typeof useMascotBlink>;

type MascotProps = {
  pose?: MascotPose;
  size?: MascotSize;
  onPress?: () => void;
  accessibilityLabel?: string;
  ref?: Ref<MascotHandle>;
  blinking?: boolean;
  tilt?: number;
  loudness?: SharedValue<number>;
  hopHeight?: SharedValue<number>;
};

const styles = StyleSheet.create({
  hitArea: { position: 'absolute', left: '27%', right: '27%', top: '26%', bottom: '13%' },
});

type MascotLayerProps = {
  layer: { pose: MascotPose; dimension: number; blinking: boolean; lidStyle: LidStyle };
  matrix: readonly number[];
};

function MascotLayer({ layer, matrix }: MascotLayerProps) {
  return (
    <>
      <MascotArt source={mascotPoseArt[layer.pose]} matrix={matrix} dimension={layer.dimension} />
      {layer.blinking ? <MascotLids matrix={matrix} style={layer.lidStyle} /> : null}
    </>
  );
}

type MascotMoves = Pick<ReturnType<typeof useMascotMotion>, 'kick' | 'hop' | 'chew'>;

function useMascotHandle(ref: Ref<MascotHandle> | undefined, { kick, hop, chew }: MascotMoves) {
  useImperativeHandle(
    ref,
    () => ({
      poke: () => {
        kick(mascotKick.poke);
      },
      hop: () => {
        hop(mascotHop.joy, mascotHop.joyEcho);
      },
      chew,
      kick: (impulse: number) => {
        kick(impulse);
      },
      jump: (...launchVelocities: number[]) => {
        hop(...launchVelocities);
      },
    }),
    [chew, hop, kick],
  );
}

export function Mascot({
  pose = 'idle',
  size = 'regular',
  onPress,
  accessibilityLabel,
  ref,
  blinking = false,
  tilt = 0,
  loudness,
  hopHeight,
}: MascotProps) {
  const theme = useTheme();
  const dimension = mascotSize[size];
  const { style, shadowStyle, kick, hop, chew } = useMascotMotion({
    tired: pose === 'tired',
    tilt,
    loudness,
    hopHeight,
  });
  const lidStyle = useMascotBlink(blinking);
  const tint = useMemo(() => mascotTint(theme.palette), [theme.palette]);
  const saturation = useMoodProgress(furSaturation(theme.progress));
  const colourStyle = useAnimatedStyle(() => ({ opacity: saturation.get() }));
  const label = accessibilityLabel ?? mascotPoseLabel[pose];
  useEffect(() => {
    preloadMascotArt(Object.values(mascotPoseArt));
  }, []);

  useMascotHandle(ref, { kick, hop, chew });

  return (
    <View
      accessible={!onPress}
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ width: dimension, height: dimension }}
    >
      <MascotShadow dimension={dimension} style={shadowStyle} />
      <Animated.View style={[StyleSheet.absoluteFill, style]}>
        <MascotLayer layer={{ pose, dimension, blinking, lidStyle }} matrix={tint.grey} />
        <Animated.View style={[StyleSheet.absoluteFill, colourStyle]}>
          <MascotLayer layer={{ pose, dimension, blinking, lidStyle }} matrix={tint.colour} />
        </Animated.View>
      </Animated.View>
      {onPress ? (
        <Pressable
          feedback="none"
          haptic="impactLight"
          accessibilityLabel={label}
          accessibilityHint="Pokes Max"
          onPress={() => {
            kick(mascotKick.poke);
            onPress();
          }}
          style={styles.hitArea}
        />
      ) : null}
    </View>
  );
}
