import { stackPresets } from '@/shared/navigation';
import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return <Stack screenOptions={stackPresets.push} />;
}
