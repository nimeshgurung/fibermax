import { Canvas, Picture } from '@shopify/react-native-skia';
import type { SkPicture } from '@shopify/react-native-skia';
import type { SharedValue } from 'react-native-reanimated';

type CrowdColonyProps = {
  picture: SharedValue<SkPicture>;
  width: number;
  height: number;
  label: string;
};

export function CrowdColony({ picture, width, height, label }: CrowdColonyProps) {
  return (
    <Canvas
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={{ width, height, pointerEvents: 'none' }}
    >
      <Picture picture={picture} />
    </Canvas>
  );
}
