import { Pressable, Text, controlHeight, radius, space, useTheme } from '@fibermax/design-system';
import { View } from 'react-native';
import type { NavigationAction } from './navigation.types';
import { runNavigationAction } from './navigation.utils';

type ActionListProps = {
  actions: readonly NavigationAction[];
};

export function ActionList({ actions }: ActionListProps) {
  const { color } = useTheme();
  return (
    <View style={{ gap: space.sm }}>
      {actions.map((action) => (
        <Pressable
          key={action.label}
          accessibilityRole="button"
          onPress={() => {
            action.before?.();
            runNavigationAction(action);
          }}
          style={{
            minHeight: controlHeight.large,
            justifyContent: 'center',
            paddingHorizontal: space.xl,
            borderRadius: radius.full,
            backgroundColor: color.primary,
          }}
        >
          <Text variant="callout" color="onPrimary" align="center">
            {action.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
