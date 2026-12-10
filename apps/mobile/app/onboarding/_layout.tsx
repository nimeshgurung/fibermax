import { Slot } from 'expo-router';
import { View } from 'react-native';
import { OnboardingSceneScreen } from '@/features/onboarding';

export default function OnboardingLayout() {
  return (
    <View style={{ flex: 1 }}>
      <OnboardingSceneScreen />
      <Slot />
    </View>
  );
}
