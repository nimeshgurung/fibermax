import { useTheme } from '@fibermax/design-system';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { stackPresets } from './navigation-presets.constants';
import { screensDrawStatusBar } from './status-bar.constants';
import { useStatusBarOverDark } from './status-bar.store';
import { useStackOptions } from './useStackOptions.hook';

function GlobalStatusBar({ overDark }: { overDark: boolean }) {
  const { scheme } = useTheme();
  const light = overDark || scheme === 'dark';
  return <StatusBar barStyle={light ? 'light-content' : 'dark-content'} animated />;
}

export function RootStack() {
  const screenOptions = useStackOptions(stackPresets.push);
  const overDark = useStatusBarOverDark();
  const tabsStatusBar = screensDrawStatusBar
    ? {
        statusBarStyle: overDark ? ('light' as const) : screenOptions.statusBarStyle,
        statusBarAnimation: 'fade' as const,
      }
    : {};
  return (
    <>
      {screensDrawStatusBar ? null : <GlobalStatusBar overDark={overDark} />}
      <Stack screenOptions={screenOptions}>
        <Stack.Screen name="index" options={{ animation: 'none' }} />
        <Stack.Screen name="onboarding" options={stackPresets.root} />
        <Stack.Screen name="(tabs)" options={{ ...stackPresets.root, ...tabsStatusBar }} />
        <Stack.Screen name="settings" options={{ ...stackPresets.overlay, animation: 'none' }} />
        <Stack.Screen name="camera" options={stackPresets.fullScreenCover} />
        <Stack.Screen name="ask-max" options={{ ...stackPresets.overlay, animation: 'none' }} />
      </Stack>
    </>
  );
}
