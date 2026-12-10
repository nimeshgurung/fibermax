import type { PaletteName } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { AbsoluteFill } from 'remotion';
import { brandColors } from './brand-colors.utils';

type SceneProps = {
  progress: number;
  palette?: PaletteName;
  children?: ReactNode;
};

export function Scene({ progress, palette, children }: SceneProps) {
  const color = brandColors(progress, palette);
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${color.sky} 0%, ${color.page} 55%, ${color.pageDeep} 100%)`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
}
