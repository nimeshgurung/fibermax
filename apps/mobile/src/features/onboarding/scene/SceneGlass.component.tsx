import { BlurView } from 'expo-blur';
import type { ViewStyle } from 'react-native';

type SceneGlassProps = { blur: number; radius?: number };

const NATIVE_INTENSITY_PER_PIXEL = 3;

export function SceneGlass({ blur, radius = 0 }: SceneGlassProps) {
  const frame: ViewStyle = {
    position: 'absolute',
    inset: 0,
    borderRadius: radius,
    overflow: 'hidden',
  };
  return (
    <BlurView
      pointerEvents="none"
      intensity={Math.min(100, blur * NATIVE_INTENSITY_PER_PIXEL)}
      tint="light"
      style={frame}
    />
  );
}
