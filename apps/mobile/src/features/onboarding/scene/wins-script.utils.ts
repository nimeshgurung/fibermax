import { hapticForInteraction, playHaptic } from '@fibermax/design-system';
import { maxLines } from '../onboarding.constants';
import { tweaksBeats } from '../onboarding.motion';
import { loadTweaks, onboardingState } from '../onboarding.store';
import type { Cue } from './cue.utils';
import { dealCards, openWins } from './plan-script.utils';

export async function findWins(cue: Cue, startedAt: number) {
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
  await dealCards(cue, state.draft);
}

export async function playWins(cue: Cue) {
  openWins(cue);
  await findWins(cue, Date.now());
}
