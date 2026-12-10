import { useId } from 'react';
import type { ImageSourcePropType } from 'react-native';
import Svg, { FeColorMatrix, Filter, Image } from 'react-native-svg';

type MascotArtProps = {
  source: ImageSourcePropType;
  matrix: readonly number[];
  dimension: number;
  sRGB?: boolean;
};

const NOT_ID_SAFE = /[^a-zA-Z0-9_-]/g;

export function MascotArt({ source, matrix, dimension, sRGB = false }: MascotArtProps) {
  const space = sRGB ? { colorInterpolationFilters: 'sRGB' } : {};
  const filterId = `mascot-tint-${useId().replace(NOT_ID_SAFE, '')}`;
  return (
    <Svg width={dimension} height={dimension} pointerEvents="none">
      <Filter id={filterId} x={0} y={0} width="100%" height="100%" {...space}>
        <FeColorMatrix type="matrix" values={[...matrix]} />
      </Filter>
      <Image
        href={source}
        width={dimension}
        height={dimension}
        preserveAspectRatio="xMidYMid meet"
        filter={`url(#${filterId})`}
      />
    </Svg>
  );
}
