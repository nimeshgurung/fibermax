import { useMemo } from 'react';
import { View } from 'react-native';
import type { Palette } from '../../tokens';
import { MascotArt } from './MascotArt.component';
import { mascotPoseArt } from './mascot-art.data';
import { portraitTint } from './mascot-tint.utils';
import type { MascotPose } from './mascot.types';

export type MascotPortraitProps = {
  palette: Palette;
  dimension: number;
  pose?: MascotPose;
};

export function MascotPortrait({ palette, dimension, pose = 'idle' }: MascotPortraitProps) {
  const matrix = useMemo(() => portraitTint(palette), [palette]);
  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      pointerEvents="none"
      style={{ width: dimension, height: dimension }}
    >
      <MascotArt source={mascotPoseArt[pose]} matrix={matrix} dimension={dimension} sRGB />
    </View>
  );
}
