import { useLongPressGesture } from 'react-native-gesture-handler';
import { hapticForInteraction, playHaptic } from '../haptics';
import type { HapticName } from '../haptics';
import { longPressTiming } from './long-press.constants';

type LongPressOptions = {
  onLongPress: () => void;
  haptic?: HapticName;
  enabled?: boolean;
};

export function useLongPress({
  onLongPress,
  haptic = hapticForInteraction.longPress,
  enabled = true,
}: LongPressOptions) {
  return useLongPressGesture({
    minDuration: longPressTiming.minDuration,
    maxDistance: longPressTiming.maxDistance,
    enabled,
    runOnJS: true,
    onActivate: () => {
      playHaptic(haptic);
      onLongPress();
    },
  });
}
