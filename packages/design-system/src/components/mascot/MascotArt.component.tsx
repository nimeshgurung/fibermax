import { Canvas, ColorMatrix, Image } from '@shopify/react-native-skia';
import type { ImageSourcePropType } from 'react-native';
import { useMascotImage } from './useMascotImage.hook';

type MascotArtProps = {
  source: ImageSourcePropType;
  matrix: readonly number[];
  dimension: number;
};

export function MascotArt({ source, matrix, dimension }: MascotArtProps) {
  const image = useMascotImage(source);
  return (
    <Canvas style={{ width: dimension, height: dimension }} pointerEvents="none">
      {image ? (
        <Image image={image} x={0} y={0} width={dimension} height={dimension} fit="contain">
          <ColorMatrix matrix={[...matrix]} />
        </Image>
      ) : null}
    </Canvas>
  );
}
