import {
  Pressable,
  fixedColors,
  hapticForInteraction,
  radius,
  space,
} from '@fibermax/design-system';
import { View } from 'react-native';

const SHUTTER = 76;
const RING = space.xxs;

type ShutterButtonProps = {
  onPress: () => void;
  disabled: boolean;
};

export function ShutterButton({ onPress, disabled }: ShutterButtonProps) {
  return (
    <Pressable
      accessibilityLabel="Take photo"
      haptic={hapticForInteraction.capture}
      disabled={disabled}
      onPress={onPress}
      style={{
        width: SHUTTER,
        height: SHUTTER,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        borderWidth: RING,
        borderColor: fixedColors.white,
      }}
    >
      <View
        style={{
          width: SHUTTER - RING * 4,
          height: SHUTTER - RING * 4,
          borderRadius: radius.full,
          backgroundColor: fixedColors.white,
        }}
      />
    </Pressable>
  );
}
