import type { TallyResponse, Tweak } from '@fibermax/api-contract';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { sampleProfile } from '@/shared/profile';
import {
  choosePace,
  fillExampleDay,
  fillExampleTweaks,
  finishOnboarding,
  loadTweaks,
  onboardingState,
  resetOnboarding,
  skipOnboarding,
  submitDay,
  toggleTweak,
} from '.';

const api = vi.hoisted(() => ({
  requestTally: vi.fn<(said: string) => Promise<TallyResponse>>(),
  requestTweaks: vi.fn<(foods: unknown) => Promise<readonly Tweak[]>>(),
  requestVoiceToken: vi.fn(),
}));

const profile = vi.hoisted(() => ({ updateProfile: vi.fn() }));

vi.mock('@/shared/api', () => api);
vi.mock('@/shared/profile', async (original) => ({
  ...(await original<object>()),
  updateProfile: profile.updateProfile,
}));
vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));
vi.mock('react-native-reanimated', () => ({}));
vi.mock('react-native-worklets', () => ({}));
vi.mock('expo-router', () => ({}));
vi.mock('@siteed/audio-studio', () => ({}));

const lentilDay: TallyResponse = {
  foods: [
    { words: 'toast', label: 'White toast', grams: 2, group: 'grains' },
    { words: 'lentil soup', label: 'Lentil soup', grams: 7, group: 'legumes' },
  ],
  totalGrams: 9,
  reply: 'Lentils! Nice.',
};

const lentilTweaks: Tweak[] = [
  {
    id: 'seeded-toast',
    title: 'Seeded toast',
    why: 'Same toast, more crunch.',
    grams: 3,
    group: 'grains',
    replaces: 'White toast',
  },
  {
    id: 'apple-snack',
    title: 'An apple at four',
    why: 'Sweet, quick, and travels well.',
    grams: 4,
    group: 'fruit',
    replaces: null,
  },
];

const said = 'Toast in the morning and lentil soup for lunch.';

beforeEach(() => {
  vi.clearAllMocks();
  resetOnboarding();
});

describe('onboarding flow', () => {
  it('turns what was said into foods, tweaks, a pace and a saved profile', async () => {
    api.requestTally.mockResolvedValue(lentilDay);
    api.requestTweaks.mockResolvedValue(lentilTweaks);

    expect(await submitDay(`  ${said}  `)).toBe(true);
    expect(api.requestTally).toHaveBeenCalledWith(said);
    expect(onboardingState().draft).toMatchObject({ said, baseGrams: 9, reply: 'Lentils! Nice.' });

    await loadTweaks();
    expect(api.requestTweaks).toHaveBeenCalledWith(lentilDay.foods);
    expect(onboardingState().tweaks).toBe('idle');

    toggleTweak('apple-snack');
    choosePace(3);
    finishOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith({
      onboarded: true,
      said,
      foods: lentilDay.foods,
      baseGrams: 9,
      tweaks: [lentilTweaks[0]],
      pace: 3,
    });
  });

  it('keeps a tweak that was skipped and then kept again', async () => {
    api.requestTally.mockResolvedValue(lentilDay);
    api.requestTweaks.mockResolvedValue(lentilTweaks);
    await submitDay(said);
    await loadTweaks();

    toggleTweak('seeded-toast');
    toggleTweak('seeded-toast');
    finishOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith(
      expect.objectContaining({ tweaks: lentilTweaks }),
    );
  });

  it('recovers from a failed tally with the example day', async () => {
    api.requestTally.mockRejectedValue(new Error('offline'));

    expect(await submitDay(said)).toBe(false);
    expect(onboardingState().tally).toBe('failed');

    fillExampleDay();
    expect(onboardingState().tally).toBe('idle');
    await loadTweaks();
    expect(api.requestTweaks).not.toHaveBeenCalled();
    finishOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith(
      expect.objectContaining({
        onboarded: true,
        said: sampleProfile.said,
        foods: sampleProfile.foods,
        baseGrams: sampleProfile.baseGrams,
        tweaks: sampleProfile.tweaks,
      }),
    );
  });

  it('retries failed tweaks, then falls back to the example tweaks', async () => {
    api.requestTally.mockResolvedValue(lentilDay);
    api.requestTweaks.mockRejectedValue(new Error('timeout'));
    await submitDay(said);

    await loadTweaks();
    expect(onboardingState().tweaks).toBe('failed');
    await loadTweaks();
    expect(api.requestTweaks).toHaveBeenCalledTimes(2);

    fillExampleTweaks();
    expect(onboardingState().tweaks).toBe('idle');
    finishOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith(
      expect.objectContaining({ foods: lentilDay.foods, tweaks: sampleProfile.tweaks }),
    );
  });

  it('ignores a tally answer that arrives after the person started over', async () => {
    let answer: (tally: TallyResponse) => void = () => undefined;
    api.requestTally.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );

    const pending = submitDay(said);
    resetOnboarding();
    answer(lentilDay);

    expect(await pending).toBe(false);
    expect(onboardingState().draft.foods).toEqual(sampleProfile.foods);
  });

  it('skips straight to the sample profile', () => {
    skipOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith({ ...sampleProfile, onboarded: true });
  });
});
