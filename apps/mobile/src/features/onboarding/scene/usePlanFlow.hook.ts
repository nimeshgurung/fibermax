import { hapticForInteraction, playHaptic } from '@fibermax/design-system';
import { useRouter } from 'expo-router';
import { maxLines, paceChoices } from '../onboarding.constants';
import type { Pace } from '../onboarding.constants';
import { maxMoves, tweaksBeats } from '../onboarding.motion';
import {
  choosePace,
  fillExampleTweaks,
  finishOnboarding,
  loadTweaks,
  onboardingState,
  toggleTweak,
} from '../onboarding.store';
import { keptTweaks, sumGrams, winsLine } from '../onboarding.utils';
import { jump, kick } from './cue.utils';
import type { Cue } from './cue.utils';
import { dealCards, gatherChips, openPace, openWins, playFinish } from './plan-script.utils';

type Play = (script: (cue: Cue) => Promise<void>) => void;

async function findWins(cue: Cue, cardTop: number, startedAt: number) {
  await loadTweaks();
  if (!cue.alive()) return;
  const state = onboardingState();
  if (state.tweaks === 'failed') {
    cue.patch({
      thinking: false,
      step: 'trouble',
      trouble: 'tweaks',
      line: maxLines.tweaksTrouble,
      pose: 'tired',
    });
    playHaptic(hapticForInteraction.failure);
    return;
  }
  const waited = Date.now() - startedAt;
  if (!(await cue.nap(Math.max(0, tweaksBeats.gather - waited)))) return;
  await dealCards(cue, state.draft, cardTop);
}

export function usePlanFlow(play: Play) {
  const router = useRouter();

  const wins = () => {
    play(async (cue) => {
      const { draft } = onboardingState();
      openWins(cue, draft);
      await findWins(cue, gatherChips(cue, draft.foods.length), Date.now());
    });
  };

  return {
    wins,
    retryWins: () => {
      play(async (cue) => {
        cue.patch({ step: null, thinking: true, line: maxLines.findingWins, pose: 'open' });
        await findWins(cue, gatherChips(cue, onboardingState().draft.foods.length), Date.now());
      });
    },
    exampleWins: () => {
      fillExampleTweaks();
      play(async (cue) => {
        await dealCards(
          cue,
          onboardingState().draft,
          gatherChips(cue, onboardingState().draft.foods.length),
        );
      });
    },
    toggle: (id: string, patch: Cue['patch']) => {
      toggleTweak(id);
      const { draft } = onboardingState();
      const kept = keptTweaks(draft.tweaks ?? [], draft.skipped);
      patch({
        gramsTo: draft.baseGrams + sumGrams(kept),
        line: kept.length ? winsLine(kept.length) : maxLines.keepOne,
      });
    },
    pace: () => {
      play((cue) => openPace(cue, onboardingState().draft));
    },
    pick: (pace: Pace, cue: Pick<Cue, 'patch' | 'maxRef'>) => {
      choosePace(pace);
      const choice = paceChoices[pace - 1];
      cue.patch({ line: choice?.line ?? '', pose: pace === 1 ? 'idle' : 'joy' });
      kick(cue, pace === 3 ? maxMoves.keenKick : maxMoves.calmKick);
      if (pace > 1) jump(cue, pace === 3 ? maxMoves.keenJump : maxMoves.steadyJump);
    },
    start: () => {
      play((cue) =>
        playFinish(cue, onboardingState().draft, () => {
          finishOnboarding();
          playHaptic(hapticForInteraction.taskComplete);
          router.replace('/today');
        }),
      );
    },
  };
}
