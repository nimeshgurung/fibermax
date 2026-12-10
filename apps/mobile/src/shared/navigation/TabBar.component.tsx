import { TabBar as FloatingTabBar, space } from '@fibermax/design-system';
import type { IconName } from '@fibermax/design-system';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { View } from 'react-native';
import { AskMaxPill } from './AskMaxPill.component';

const tabIcons: Readonly<Record<string, IconName>> = {
  today: 'calendar',
  plan: 'vine',
  collections: 'jar',
};

export function TabBar({ state, descriptors, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const selectedKey = state.routes[state.index]?.key ?? '';
  const items = state.routes.map((route) => ({
    key: route.key,
    label: descriptors[route.key]?.options.title ?? route.name,
    icon: tabIcons[route.name] ?? 'calendar',
  }));
  return (
    <View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        gap: space.md,
        pointerEvents: 'box-none',
      }}
    >
      <AskMaxPill />
      <FloatingTabBar
        items={items}
        selectedKey={selectedKey}
        bottomInset={insets.bottom}
        onSelect={(key) => {
          const event = emitter.emit({ type: 'tabPress', target: key, canPreventDefault: true });
          if (key !== selectedKey && !event.defaultPrevented) navigateToTab(key);
        }}
      />
    </View>
  );
}
