import Animated from 'react-native-reanimated';
import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { Pressable, Text } from '../../primitives';
import { controlHeight, space } from '../../tokens';
import { useSelectBump } from './useSelectBump.hook';

type TabButtonProps = {
  label: string;
  icon: IconName;
  selected: boolean;
  onPress: () => void;
};

export function TabButton({ label, icon, selected, onPress }: TabButtonProps) {
  const style = useSelectBump(selected);

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      haptic={selected ? undefined : 'selection'}
      onPress={onPress}
      style={{
        flex: 1,
        height: controlHeight.large,
        alignItems: 'center',
        justifyContent: 'center',
        gap: space.xxxs,
      }}
    >
      <Animated.View style={style}>
        <Icon
          name={icon}
          size="tab"
          selected={selected}
          color={selected ? 'primaryStrong' : 'textMuted'}
        />
      </Animated.View>
      <Text
        variant="caption2"
        color={selected ? 'primaryStrong' : 'textMuted'}
        numberOfLines={1}
        accessibilityElementsHidden
      >
        {label}
      </Text>
    </Pressable>
  );
}
