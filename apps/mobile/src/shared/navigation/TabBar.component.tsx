import type { IconName } from '@fibermax/design-system';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { AskMaxPill } from './AskMaxPill.component';
import { GlassTabBar } from './GlassTabBar.component';
import { tabChrome, useTabChromeHidden } from './tab-chrome.store';

const HIDDEN_DROP_PERCENT = 130;
const BAR_BOTTOM = 22;
const CHROME_HEIGHT = 160;

function useChromeStyles() {
  const hidden = useTabChromeHidden();
  const { slide, fade, pill } = tabChrome;
  const barStyle = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ translateY: `${slide.get() * HIDDEN_DROP_PERCENT}%` }],
  }));
  const pillStyle = useAnimatedStyle(() => ({ opacity: pill.get() }));
  return { hidden, barStyle, pillStyle };
}

const tabIcons: Readonly<Record<string, IconName>> = {
  today: 'calendar',
  plan: 'vine',
  collections: 'jar',
  challenges: 'cups',
};

function TabChrome({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const { hidden, barStyle, pillStyle } = useChromeStyles();
  const selectedKey = state.routes[state.index]?.key ?? '';
  const items = state.routes.map((route) => ({
    key: route.key,
    label: descriptors[route.key]?.options.title ?? route.name,
    icon: tabIcons[route.name] ?? 'calendar',
  }));
  return (
    <View pointerEvents={hidden ? 'none' : 'box-none'} style={styles.chrome}>
      <Animated.View pointerEvents="box-none" style={[styles.pill, pillStyle]}>
        <AskMaxPill />
      </Animated.View>
      <Animated.View pointerEvents="box-none" style={[styles.bar, barStyle]}>
        <GlassTabBar
          items={items}
          selectedKey={selectedKey}
          onSelect={(key) => {
            const event = emitter.emit({ type: 'tabPress', target: key, canPreventDefault: true });
            if (key !== selectedKey && !event.defaultPrevented) navigateToTab(key);
          }}
        />
      </Animated.View>
    </View>
  );
}

export function TabBar(props: BottomTabBarProps) {
  return <TabChrome {...props} />;
}

const styles = StyleSheet.create({
  chrome: { position: 'absolute', left: 0, right: 0, bottom: 0, height: CHROME_HEIGHT },
  pill: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  bar: { position: 'absolute', left: 0, right: 0, bottom: BAR_BOTTOM },
});
