import type { TallyFood, Tweak } from '@fibermax/api-contract';
import { useSyncExternalStore } from 'react';
import { requestTally, requestTweaks } from '@/shared/api';
import { sampleProfile, updateProfile } from '@/shared/profile';
import { maxLines } from './onboarding.constants';
import type { Pace } from './onboarding.constants';
import { keptTweaks } from './onboarding.utils';

type OnboardingDraft = {
  said: string;
  foods: readonly TallyFood[];
  baseGrams: number;
  reply: string;
  tweaks: readonly Tweak[] | null;
  skipped: readonly string[];
  pace: Pace;
};

type RequestStatus = 'idle' | 'loading' | 'failed';

type OnboardingState = {
  draft: OnboardingDraft;
  tally: RequestStatus;
  tweaks: RequestStatus;
};

const exampleDraft: OnboardingDraft = {
  said: sampleProfile.said,
  foods: sampleProfile.foods,
  baseGrams: sampleProfile.baseGrams,
  reply: maxLines.exampleReply,
  tweaks: sampleProfile.tweaks,
  skipped: [],
  pace: sampleProfile.pace,
};

const initialState: OnboardingState = { draft: exampleDraft, tally: 'idle', tweaks: 'idle' };

let state = initialState;
let tallyAttempt = 0;
let tweaksAttempt = 0;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setState(change: Partial<OnboardingState>) {
  state = { ...state, ...change };
  listeners.forEach((listener) => {
    listener();
  });
}

function changeDraft(change: Partial<OnboardingDraft>) {
  setState({ draft: { ...state.draft, ...change } });
}

export function useOnboardingState(): OnboardingState {
  return useSyncExternalStore(subscribe, () => state);
}

export function onboardingState(): OnboardingState {
  return state;
}

export function resetOnboarding() {
  tallyAttempt += 1;
  tweaksAttempt += 1;
  setState(initialState);
}

export async function submitDay(said: string): Promise<boolean> {
  const attempt = ++tallyAttempt;
  const spoken = said.trim();
  setState({ tally: 'loading' });
  try {
    const tally = await requestTally(spoken);
    if (attempt !== tallyAttempt) return false;
    tweaksAttempt += 1;
    setState({
      tally: 'idle',
      tweaks: 'idle',
      draft: {
        ...state.draft,
        said: spoken,
        foods: tally.foods,
        baseGrams: tally.totalGrams,
        reply: tally.reply,
        tweaks: null,
        skipped: [],
      },
    });
    return true;
  } catch {
    if (attempt === tallyAttempt) setState({ tally: 'failed' });
    return false;
  }
}

export function fillExampleDay() {
  tallyAttempt += 1;
  tweaksAttempt += 1;
  setState({ tally: 'idle', tweaks: 'idle', draft: { ...exampleDraft, pace: state.draft.pace } });
}

export async function loadTweaks(): Promise<void> {
  if (state.draft.tweaks) return;
  const attempt = ++tweaksAttempt;
  setState({ tweaks: 'loading' });
  try {
    const tweaks = await requestTweaks(state.draft.foods);
    if (attempt !== tweaksAttempt) return;
    setState({ tweaks: 'idle', draft: { ...state.draft, tweaks, skipped: [] } });
  } catch {
    if (attempt === tweaksAttempt) setState({ tweaks: 'failed' });
  }
}

export function fillExampleTweaks() {
  tweaksAttempt += 1;
  setState({
    tweaks: 'idle',
    draft: { ...state.draft, tweaks: sampleProfile.tweaks, skipped: [] },
  });
}

export function toggleTweak(id: string) {
  const { skipped } = state.draft;
  changeDraft({
    skipped: skipped.includes(id) ? skipped.filter((other) => other !== id) : [...skipped, id],
  });
}

export function choosePace(pace: Pace) {
  changeDraft({ pace });
}

export function finishOnboarding() {
  const { draft } = state;
  updateProfile({
    onboarded: true,
    said: draft.said,
    foods: draft.foods,
    baseGrams: draft.baseGrams,
    tweaks: keptTweaks(draft.tweaks ?? sampleProfile.tweaks, draft.skipped),
    pace: draft.pace,
  });
}

export function skipOnboarding() {
  tallyAttempt += 1;
  tweaksAttempt += 1;
  updateProfile({ ...sampleProfile, onboarded: true });
}
