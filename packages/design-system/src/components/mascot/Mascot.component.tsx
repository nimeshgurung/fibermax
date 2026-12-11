import { useImperativeHandle, useMemo } from 'react';
import type { Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { mascotHop, mascotKick, useMascotMotion, useMoodProgress } from '../../motion';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { mascotSize } from '../../tokens';
import { MascotShadow } from './MascotShadow.component';
import { mascotPoseLabel, mascotPoses } from './mascot-art.data';
import { MascotRig } from './MascotRig.component';
import { furSaturation, mascotTint } from './mascot-tint.utils';
import type { MascotHandle, MascotPose, MascotSize } from './mascot.types';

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

type MascotMoves = Pick<ReturnType<typeof useMascotMotion>, 'kick' | 'hop' | 'chew' | 'munch'>;

function useMascotHandle(
  ref: Ref<MascotHandle> | undefined,
  { kick, hop, chew, munch }: MascotMoves,
) {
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
      munch,
      kick: (impulse: number) => {
        kick(impulse);
      },
      jump: (...launchVelocities: number[]) => {
        hop(...launchVelocities);
      },
    }),
    [chew, hop, kick, munch],
  );
}

export function Mascot({
  pose = 'idle',
  size = 'regular',
  onPress,
  accessibilityLabel,
  ref,
  blinking = true,
  tilt = 0,
  loudness,
  hopHeight,
}: MascotProps) {
  const theme = useTheme();
  const dimension = mascotSize[size];
  const { style, shadowStyle, kick, hop, chew, munch, rig } = useMascotMotion({
    tired: pose === 'tired',
    pose: mascotPoses.indexOf(pose),
    energy: Math.min(1, Math.max(0, theme.progress)),
    blinking,
    tilt,
    loudness,
    hopHeight,
  });
  const tint = useMemo(() => mascotTint(theme.palette), [theme.palette]);
  const saturation = useMoodProgress(furSaturation(theme.progress));
  const label = accessibilityLabel ?? mascotPoseLabel[pose];
  useMascotHandle(ref, { kick, hop, chew, munch });

  return (
    <View
      accessible={!onPress}
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ width: dimension, height: dimension }}
    >
      <MascotShadow dimension={dimension} style={shadowStyle} />
      <Animated.View style={[StyleSheet.absoluteFill, style]}>
        <MascotRig rig={rig} dimension={dimension} tint={tint} saturation={saturation} />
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
