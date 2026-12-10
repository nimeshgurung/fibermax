import { useEffect, useRef } from 'react';
import Animated from 'react-native-reanimated';
import { Icon } from '../../icons';
import type { IconName } from '../../icons';
import { useBump } from '../../motion';
import { Pressable, Text } from '../../primitives';
import { controlHeight, space } from '../../tokens';

type TabButtonProps = {
  label: string;
  icon: IconName;
  selected: boolean;
  onPress: () => void;
};

const ICON_BOUNCE = 1.15;

export function TabButton({ label, icon, selected, onPress }: TabButtonProps) {
  const { style, bump } = useBump(ICON_BOUNCE);
  const wasSelectedRef = useRef(selected);

  useEffect(() => {
    if (selected && !wasSelectedRef.current) bump();
    wasSelectedRef.current = selected;
  }, [bump, selected]);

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
