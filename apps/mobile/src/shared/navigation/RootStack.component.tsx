import { Stack } from 'expo-router';
import { stackPresets } from './navigation-presets.constants';
import { useStackOptions } from './useStackOptions.hook';

export function RootStack() {
  const screenOptions = useStackOptions(stackPresets.push);
  return (
    <Stack screenOptions={screenOptions}>
      <Stack.Screen name="index" options={{ animation: 'none' }} />
      <Stack.Screen name="onboarding" options={stackPresets.root} />
      <Stack.Screen name="(tabs)" options={stackPresets.root} />
      <Stack.Screen name="settings" options={{ ...stackPresets.overlay, animation: 'none' }} />
      <Stack.Screen name="camera" options={stackPresets.fullScreenCover} />
      <Stack.Screen name="ask-max" options={{ ...stackPresets.overlay, animation: 'none' }} />
    </Stack>
  );
}
