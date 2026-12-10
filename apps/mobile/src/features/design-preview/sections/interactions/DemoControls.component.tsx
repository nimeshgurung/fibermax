import { Pressable, Text, controlHeight, radius, space, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';

type DemoButtonProps = {
  label: string;
  onPress: () => void;
  selected?: boolean;
};

export function DemoButton({ label, onPress, selected = false }: DemoButtonProps) {
  const { color } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityState={{ selected }}
      style={{
        minHeight: controlHeight.regular,
        justifyContent: 'center',
        paddingHorizontal: space.lg,
        borderRadius: radius.full,
        backgroundColor: selected ? color.primaryStrong : color.surfaceVariant,
      }}
    >
      <Text variant="subheadline" color={selected ? 'onPrimary' : 'text'}>
        {label}
      </Text>
    </Pressable>
  );
}

const GRABBER_WIDTH = 36;
const GRABBER_HEIGHT = 5;
const GRABBER_OPACITY = 0.45;

export function Grabber() {
  const { color } = useTheme();
  return (
    <View style={{ alignItems: 'center', paddingVertical: space.xs }}>
      <View
        style={{
          width: GRABBER_WIDTH,
          height: GRABBER_HEIGHT,
          borderRadius: radius.full,
          backgroundColor: color.textMuted,
          opacity: GRABBER_OPACITY,
        }}
      />
    </View>
  );
}
