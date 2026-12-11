import { View } from 'react-native';
import { useChallengeInk } from '../kit/useChallengeInk.hook';

export function Strike() {
  const ink = useChallengeInk();
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: 5,
        right: 5,
        top: '50%',
        height: 1.2,
        backgroundColor: ink.mute,
      }}
    />
  );
}
