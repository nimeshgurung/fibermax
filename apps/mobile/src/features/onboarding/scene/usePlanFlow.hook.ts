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
type Turner = Pick<Cue, 'patch' | 'moveSheet'>;

export function usePlanFlow(play: Play) {
  const router = useRouter();

  return {
    retryWins: () => {
      play(async (cue) => {
        cue.patch({ step: null, thinking: true, line: maxLines.findingWins });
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
    viewPlan: ({ patch, moveSheet }: Turner) => {
      playHaptic(hapticForInteraction.selectionChange);
      moveSheet('plan');
      patch({ step: 'plan', line: '' });
    },
    backToSwaps: ({ patch, moveSheet }: Turner) => {
      moveSheet('swaps');
      patch({ step: 'tweaks', line: keptLine(onboardingState().draft) });
    },
    join: ({ patch, moveSheet }: Turner, how: 'up' | 'in') => {
      moveSheet('join');
      patch({ step: 'join', pose: 'joy', line: how === 'up' ? maxLines.signUp : maxLines.signIn });
    },
    enter: () => {
      finishOnboarding();
      playHaptic(hapticForInteraction.taskComplete);
      router.replace('/today');
    },
  };
}
