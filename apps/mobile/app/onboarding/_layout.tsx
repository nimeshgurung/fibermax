import { stackPresets, useStackOptions } from '@/shared/navigation';
import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  const screenOptions = useStackOptions(stackPresets.push);
  return <Stack screenOptions={screenOptions} />;
}
