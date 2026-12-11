import { mascotPoseArt } from './mascot-art.data';
import { loadMascotArt } from './useMascotImage.hook';

export function loadAllMascotArt(): Promise<void> {
  return loadMascotArt(Object.values(mascotPoseArt));
}
