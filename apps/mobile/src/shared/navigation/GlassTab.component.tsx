import { Icon, Pressable, Text, useSelectBump } from '@fibermax/design-system';
import type { IconName } from '@fibermax/design-system';
import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { useMoodInk } from './useMoodInk.hook';

type GlassTabProps = {
  label: string;
  icon: IconName;
  selected: boolean;
  onPress: () => void;
};

export function GlassTab({ label, icon, selected, onPress }: GlassTabProps) {
  const ink = useMoodInk();
  const style = useSelectBump(selected);
  const tone = selected ? ink.deep : ink.mute;
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      haptic={selected ? undefined : 'selection'}
      onPress={onPress}
      style={styles.tab}
    >
      <Animated.View style={style}>
        <Icon name={icon} size="tab" selected={selected} ink={tone} deepInk={ink.deep} />
      </Animated.View>
      <Text variant="tabLabel" ink={tone} numberOfLines={1} aria-hidden>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tab: { flex: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', gap: 3 },
});
