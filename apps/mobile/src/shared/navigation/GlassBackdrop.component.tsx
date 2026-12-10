import { fixedColors, withAlpha } from '@fibermax/design-system';
import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';
import { glassShadow } from './glass.styles';

type GlassBackdropProps = {
  ink: string;
  round: number;
  fill?: number;
};

const GLASS_FILL = 0.52;
const NATIVE_BLUR = 60;

export function GlassBackdrop({ ink, round, fill = GLASS_FILL }: GlassBackdropProps) {
  const shape = { borderRadius: round, overflow: 'hidden' as const };
  const tint = { backgroundColor: withAlpha(fixedColors.white, fill) };
  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { borderRadius: round, boxShadow: glassShadow(ink) }]}
    >
      <BlurView intensity={NATIVE_BLUR} tint="light" style={[StyleSheet.absoluteFill, shape]} />
      <View style={[StyleSheet.absoluteFill, shape, tint]} />
    </View>
  );
}
