import { Pressable, Text, controlHeight, radius, space, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';

export type PillAction = {
  label: string;
  onPress: () => void;
  active?: boolean;
};

export function ActionPill({ label, onPress, active = false }: PillAction) {
  const { color } = useTheme();
  const fill = active ? color.primaryStrong : color.surfaceVariant;
  return (
    <Pressable
      onPress={onPress}
      accessibilityState={{ selected: active }}
      style={{
        minHeight: controlHeight.regular,
        paddingHorizontal: space.lg,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        backgroundColor: fill,
      }}
    >
      <Text variant="subheadline" emphasized color={active ? 'onPrimaryStrong' : 'text'}>
        {label}
      </Text>
    </Pressable>
  );
}

export function ActionRow({ actions }: { actions: readonly PillAction[] }) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
      {actions.map((action) => (
        <ActionPill key={action.label} {...action} />
      ))}
    </View>
  );
}
