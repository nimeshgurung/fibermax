import type { ImageSourcePropType } from 'react-native';
import type { MascotPose } from './mascot.types';

declare const require: (assetPath: string) => ImageSourcePropType;

export const mascotPoseArt: Readonly<Record<MascotPose, ImageSourcePropType>> = {
  idle: require('../../../assets/mascot/idle.webp'),
  open: require('../../../assets/mascot/open.webp'),
  joy: require('../../../assets/mascot/joy.webp'),
  tired: require('../../../assets/mascot/tired.webp'),
};

export const mascotRigAtlas: ImageSourcePropType = require('../../../assets/mascot/rig.webp');

export const mascotPoseLabel: Readonly<Record<MascotPose, string>> = {
  idle: 'Max, your gut buddy',
  open: 'Max, listening with his mouth open',
  joy: 'Max, jumping for joy',
  tired: 'Max, looking tired',
};

export const mascotPoses = Object.keys(mascotPoseArt) as readonly MascotPose[];
