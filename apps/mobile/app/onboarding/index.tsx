import { Redirect } from 'expo-router';
import { useProfile } from '@/shared/profile';

export default function OnboardingRoute() {
  const { onboarded } = useProfile();
  return <Redirect href={onboarded ? '/today' : '/onboarding/ask'} />;
}
