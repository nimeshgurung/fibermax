import {
  ambientDuration,
  cornerCurve,
  fixedColors,
  radius,
  size,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { CameraView } from 'expo-camera';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import type { Plate } from '@/shared/meals';
import type { PlateShot } from './usePlateShot.hook';

const PLATE_SHARE = 0.74;
const DRIFT = 6;
const FRAME_TINT = 0.08;
const GUIDE_TINT = 0.75;
const GUIDE_WIDTH = 3;

type ViewfinderProps = {
  plate: Plate;
  shot: PlateShot;
  width: number;
  height: number;
  live: boolean;
};

function useDrift() {
  const drift = useSharedValue(0);
  useEffect(() => {
    drift.set(
      withRepeat(
        withTiming(1, { duration: ambientDuration.breathe, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
  }, [drift]);
  return useAnimatedStyle(() => ({
    transform: [{ translateX: (drift.get() - 0.5) * DRIFT }, { translateY: drift.get() * DRIFT }],
  }));
}

export function Viewfinder({ plate, shot, width, height, live }: ViewfinderProps) {
  const { color } = useTheme();
  const driftStyle = useDrift();
  const plateSize = width * PLATE_SHARE;
  const found = shot.stage !== 'seeking';
  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={`Camera view showing ${plate.label}`}
      style={{
        width,
        height,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        borderRadius: radius.screen,
        borderCurve: cornerCurve,
        borderWidth: size.hairline,
        borderColor: withAlpha(fixedColors.white, GUIDE_TINT / 2),
        backgroundColor: withAlpha(fixedColors.white, FRAME_TINT),
      }}
    >
      {live ? <CameraView style={StyleSheet.absoluteFill} facing="back" /> : null}
      <Animated.Image
        source={plate.source}
        style={[
          { width: plateSize, height: plateSize, borderRadius: radius.full },
          driftStyle,
          shot.plateStyle,
        ]}
      />
      <View
        style={{
          position: 'absolute',
          width: plateSize + GUIDE_WIDTH * 4,
          height: plateSize + GUIDE_WIDTH * 4,
          borderRadius: radius.full,
          borderWidth: GUIDE_WIDTH,
          borderStyle: found ? 'solid' : 'dashed',
          borderColor: found ? color.primary : withAlpha(fixedColors.white, GUIDE_TINT),
        }}
      />
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { backgroundColor: fixedColors.white, pointerEvents: 'none' },
          shot.flashStyle,
        ]}
      />
    </View>
  );
}
