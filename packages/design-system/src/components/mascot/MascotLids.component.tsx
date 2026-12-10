import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';
import { mascotLidColors, radius, withAlpha, fixedColors } from '../../tokens';
import { tintHex } from './mascot-tint.utils';

type MascotLidsProps = {
  matrix: readonly number[];
  style?: AnimatedStyle<ViewStyle>;
};

const LID_SHINE = 0.18;
const lids = StyleSheet.create({
  lid: {
    position: 'absolute',
    top: '47.6%',
    width: '13.4%',
    height: '14%',
    borderRadius: radius.full,
  },
  left: { left: '34.7%' },
  right: { left: '52%' },
});

export function MascotLids({ matrix, style }: MascotLidsProps) {
  const fill = tintHex(mascotLidColors.fill, matrix);
  const edge = tintHex(mascotLidColors.edge, matrix);
  const look = {
    backgroundColor: fill,
    boxShadow: [
      { inset: true, offsetX: 0, offsetY: -3, blurRadius: 0, spreadDistance: -1, color: edge },
      {
        inset: true,
        offsetX: 0,
        offsetY: 6,
        blurRadius: 8,
        color: withAlpha(fixedColors.white, LID_SHINE),
      },
    ],
  };
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { pointerEvents: 'none' }, style]}>
      <View style={[lids.lid, lids.left, look]} />
      <View style={[lids.lid, lids.right, look]} />
    </Animated.View>
  );
}
