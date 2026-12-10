import type { PaletteName } from '@fibermax/design-system/tokens';
import type { CSSProperties } from 'react';
import { Img, staticFile } from 'remotion';
import { mascotFilter } from './brand-colors.utils';

type MascotPose = 'idle' | 'open' | 'joy' | 'tired';

type MascotProps = {
  pose: MascotPose;
  size: number;
  palette?: PaletteName;
  style?: CSSProperties;
};

export function Mascot({ pose, size, palette, style }: MascotProps) {
  return (
    <Img
      src={staticFile(`mascot/${pose}.png`)}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        filter: mascotFilter(palette),
        ...style,
      }}
    />
  );
}
