import { useImperativeHandle, useMemo } from 'react';
import type { Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { mascotHop, mascotKick, useMascotMotion, useMoodProgress } from '../../motion';
import { Pressable } from '../../primitives';
import { useTheme } from '../../theme';
import { mascotSize, radius, space, withAlpha } from '../../tokens';
import { MascotArt } from './MascotArt.component';
import { mascotPoseArt, mascotPoseLabel } from './mascot-art.data';
import { furSaturation, mascotTint } from './mascot-tint.utils';
import type { MascotHandle, MascotPose, MascotSize } from './mascot.types';

type MascotProps = {
  pose?: MascotPose;
  size?: MascotSize;
  onPress?: () => void;
  accessibilityLabel?: string;
  ref?: Ref<MascotHandle>;
};

const GROUND_SHADOW_OPACITY = 0.2;

const styles = StyleSheet.create({
  groundShadow: {
    position: 'absolute',
    left: '24%',
    right: '24%',
    bottom: '1%',
    height: '8%',
    borderRadius: radius.full,
  },
  hitArea: { position: 'absolute', left: '27%', right: '27%', top: '26%', bottom: '13%' },
});

export function Mascot({
  pose = 'idle',
  size = 'regular',
  onPress,
  accessibilityLabel,
  ref,
}: MascotProps) {
  const theme = useTheme();
  const dimension = mascotSize[size];
  const { style, shadowStyle, kick, hop, chew } = useMascotMotion({ tired: pose === 'tired' });
  const tint = useMemo(() => mascotTint(theme.palette), [theme.palette]);
  const saturation = useMoodProgress(furSaturation(theme.progress));
  const colourStyle = useAnimatedStyle(() => ({ opacity: saturation.get() }));
  const shadowColour = withAlpha(theme.color.scrim, GROUND_SHADOW_OPACITY);
  const label = accessibilityLabel ?? mascotPoseLabel[pose];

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
    }),
    [chew, hop, kick],
  );

  return (
    <View
      accessible={!onPress}
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ width: dimension, height: dimension }}
    >
      <Animated.View
        style={[
          styles.groundShadow,
          {
            backgroundColor: shadowColour,
            boxShadow: [{ offsetX: 0, offsetY: 0, blurRadius: space.xs, color: shadowColour }],
          },
          shadowStyle,
        ]}
      />
      <Animated.View style={[StyleSheet.absoluteFill, style]}>
        <MascotArt source={mascotPoseArt[pose]} matrix={tint.grey} dimension={dimension} />
        <Animated.View style={[StyleSheet.absoluteFill, colourStyle]}>
          <MascotArt source={mascotPoseArt[pose]} matrix={tint.colour} dimension={dimension} />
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
