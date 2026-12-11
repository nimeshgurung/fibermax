import { hapticForInteraction, playHaptic } from '@fibermax/design-system';
import { useRouter } from 'expo-router';
import { maxLines } from '../onboarding.constants';
import {
  fillExampleTweaks,
  finishOnboarding,
  onboardingState,
  toggleTweak,
} from '../onboarding.store';
import type { Cue } from './cue.utils';
import { dealCards, keptLine } from './plan-script.utils';
import { findWins } from './wins-script.utils';

type Play = (script: (cue: Cue) => Promise<void>) => void;

export function usePlanFlow(play: Play) {
  const router = useRouter();

  return {
    retryWins: () => {
      play(async (cue) => {
        cue.patch({ step: null, thinking: true, line: maxLines.findingWins, pose: 'idle' });
        await findWins(cue, Date.now());
      });
    },
    exampleWins: () => {
      fillExampleTweaks();
      play((cue) => dealCards(cue, onboardingState().draft));
    },
    toggle: (id: string, patch: Cue['patch']) => {
      toggleTweak(id);
      patch({ line: keptLine(onboardingState().draft) });
    },
    viewPlan: (patch: Cue['patch']) => {
      patch({ step: 'plan' });
    },
    backToSwaps: (patch: Cue['patch']) => {
      patch({ step: 'tweaks' });
    },
    enter: () => {
      finishOnboarding();
      playHaptic(hapticForInteraction.taskComplete);
      router.replace('/today');
    },
  };
}
