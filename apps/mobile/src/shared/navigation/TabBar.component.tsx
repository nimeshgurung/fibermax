import { Pressable, Text, controlHeight, space, useTheme } from '@fibermax/design-system';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { View } from 'react-native';

export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const { color } = useTheme();
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        paddingBottom: insets.bottom,
        paddingTop: space.xs,
        backgroundColor: color.surface,
        borderTopWidth: 1,
        borderTopColor: color.outline,
      }}
    >
      {state.routes.map((route, index) => {
        const focused = index === state.index;
        const title = descriptors[route.key]?.options.title ?? route.name;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            onPress={() => {
              const event = emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) navigateToTab(route.key);
            }}
            style={{ flex: 1, minHeight: controlHeight.regular, justifyContent: 'center' }}
          >
            <Text variant="footnote" align="center" color={focused ? 'primaryStrong' : 'textMuted'}>
              {title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
