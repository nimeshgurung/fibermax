import { Pressable, controlHeight, radius, space, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';

type DemoToggleProps = {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
};

const TRACK_WIDTH = 52;

export function DemoToggle({ label, on, onChange }: DemoToggleProps) {
  const { color } = useTheme();
  return (
    <Pressable
      feedback="none"
      haptic="selection"
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: on }}
      onPress={() => {
        onChange(!on);
      }}
      style={{
        width: TRACK_WIDTH,
        height: controlHeight.compact,
        padding: space.xxxs,
        borderRadius: radius.full,
        alignItems: on ? 'flex-end' : 'flex-start',
        backgroundColor: on ? color.success : color.outlineStrong,
      }}
    >
      <View
        style={{
          width: controlHeight.compact - space.xxs,
          height: controlHeight.compact - space.xxs,
          borderRadius: radius.full,
          backgroundColor: color.surfaceRaised,
        }}
      />
    </Pressable>
  );
}
