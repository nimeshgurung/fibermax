import { Canvas, Picture } from '@shopify/react-native-skia';
import { useWindowDimensions } from 'react-native';
import { useColonyPicture } from './useColonyPicture.hook';
import type { ColonyInput } from './useColonyPicture.hook';

export function GutColonyCanvas(input: ColonyInput) {
  const { width, height } = useWindowDimensions();
  const picture = useColonyPicture(input, width, height);
  return (
    <Canvas style={{ position: 'absolute', left: 0, top: 0, width, height, pointerEvents: 'none' }}>
      <Picture picture={picture} />
    </Canvas>
  );
}
