import type { TallyResponse, Tweak } from '@fibermax/api-contract';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { exampleFoods, exampleSaid, exampleTweaks } from './onboarding.constants';
import {
  choosePace,
  fillExampleDay,
  fillExampleTweaks,
  finishOnboarding,
  loadTweaks,
  onboardingState,
  resetOnboarding,
  rewindDay,
  submitMeal,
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
vi.mock('react-native-reanimated', () => ({
  default: { createAnimatedComponent: (component: unknown) => component },
}));
vi.mock('react-native-worklets', () => ({}));
vi.mock('react-native-gesture-handler', () => ({}));
vi.mock('expo-router', () => ({}));
vi.mock('@/features/plan', () => ({}));
vi.mock('@/features/today', () => ({}));
vi.mock('@siteed/audio-studio', () => ({}));
vi.mock('expo-blur', () => ({}));
vi.mock('react-native-svg', () => ({ Path: 'Path' }));
vi.mock('react-native-safe-area-context', () => ({}));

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

    expect(await submitMeal(`  ${said}  `, 0)).toEqual({ said, foods: lentilDay.foods });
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

  it('adds each meal to the day and counts a short no as nothing eaten', async () => {
    const pasta = { words: 'pasta', label: 'Pasta', grams: 3.5, group: 'grains' } as const;
    api.requestTally
      .mockResolvedValueOnce(lentilDay)
      .mockResolvedValueOnce({ foods: [pasta], totalGrams: 3.5, reply: 'Tasty.' });

    await submitMeal(said, 0);
    expect(await submitMeal('Then pasta for tea.', 1)).toEqual({
      said: 'Then pasta for tea.',
      foods: [pasta],
    });
    expect(await submitMeal('no', 2)).toEqual({ said: 'no', foods: [] });

    expect(api.requestTally).toHaveBeenCalledTimes(2);
    expect(onboardingState().draft).toMatchObject({
      said: `${said} Then pasta for tea.`,
      foods: [...lentilDay.foods, pasta],
      baseGrams: 13,
    });

    rewindDay(1);
    expect(onboardingState().draft).toMatchObject({ said, foods: lentilDay.foods, baseGrams: 9 });
  });

  it('keeps a tweak that was skipped and then kept again', async () => {
    api.requestTally.mockResolvedValue(lentilDay);
    api.requestTweaks.mockResolvedValue(lentilTweaks);
    await submitMeal(said, 0);
    await loadTweaks();

    toggleTweak('seeded-toast');
    toggleTweak('seeded-toast');
    finishOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith(
      expect.objectContaining({ tweaks: lentilTweaks }),
    );
  });

  it('deals only the first two tweaks when more come back', async () => {
    api.requestTally.mockResolvedValue(lentilDay);
    const third: Tweak = {
      id: 'oat-bar',
      title: 'An oat bar',
      why: 'Easy.',
      grams: 2,
      group: 'grains',
      replaces: null,
    };
    api.requestTweaks.mockResolvedValue([...lentilTweaks, third]);
    await submitMeal(said, 0);
    await loadTweaks();

    expect(onboardingState().draft.tweaks).toEqual(lentilTweaks);
  });

  it('recovers from a failed tally with the example day', async () => {
    api.requestTally.mockRejectedValue(new Error('offline'));

    expect(await submitMeal(said, 0)).toBeNull();
    expect(onboardingState().tally).toBe('failed');

    fillExampleDay();
    expect(onboardingState().tally).toBe('idle');
    await loadTweaks();
    expect(api.requestTweaks).not.toHaveBeenCalled();
    finishOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith(
      expect.objectContaining({
        onboarded: true,
        said: exampleSaid,
        foods: exampleFoods,
        baseGrams: 13,
        tweaks: exampleTweaks,
      }),
    );
  });

  it('retries failed tweaks, then falls back to the example tweaks', async () => {
    api.requestTally.mockResolvedValue(lentilDay);
    api.requestTweaks.mockRejectedValue(new Error('timeout'));
    await submitMeal(said, 0);

    await loadTweaks();
    expect(onboardingState().tweaks).toBe('failed');
    await loadTweaks();
    expect(api.requestTweaks).toHaveBeenCalledTimes(2);

    fillExampleTweaks();
    expect(onboardingState().tweaks).toBe('idle');
    finishOnboarding();

    expect(profile.updateProfile).toHaveBeenCalledWith(
      expect.objectContaining({ foods: lentilDay.foods, tweaks: exampleTweaks }),
    );
  });

  it('ignores a tally answer that arrives after the person started over', async () => {
    let answer: (tally: TallyResponse) => void = () => undefined;
    api.requestTally.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );

    const pending = submitMeal(said, 0);
    resetOnboarding();
    answer(lentilDay);

    expect(await pending).toBeNull();
    expect(onboardingState().draft.foods).toEqual(exampleFoods);
  });
});
