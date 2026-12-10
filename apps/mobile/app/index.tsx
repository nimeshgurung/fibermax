import { Redirect } from 'expo-router';
import { useProfile } from '@/shared/profile';

export default function HomeRoute() {
  const { onboarded } = useProfile();
  return <Redirect href={onboarded ? '/today' : '/onboarding'} />;
}
