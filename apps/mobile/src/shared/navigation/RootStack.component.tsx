import { Stack } from 'expo-router';
import { stackPresets } from './navigation-presets.constants';

export function RootStack() {
  return (
    <Stack screenOptions={stackPresets.push}>
      <Stack.Screen name="index" options={{ animation: 'none' }} />
      <Stack.Screen name="onboarding" options={stackPresets.root} />
      <Stack.Screen name="(tabs)" options={stackPresets.root} />
      <Stack.Screen name="settings" options={stackPresets.sheet} />
      <Stack.Screen name="camera" options={stackPresets.fullScreenCover} />
      <Stack.Screen name="ask-max" options={stackPresets.overlay} />
    </Stack>
  );
}
