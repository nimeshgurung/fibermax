import { hapticForInteraction, playHaptic } from '@fibermax/design-system';
import { useRouter } from 'expo-router';
import { finishOnboarding, skipOnboarding } from './onboarding.store';

export function useOnboardingExit() {
  const router = useRouter();
  return {
    skip: () => {
      skipOnboarding();
      router.replace('/today');
    },
    finish: () => {
      finishOnboarding();
      playHaptic(hapticForInteraction.taskComplete);
      router.replace('/today');
    },
  };
}
