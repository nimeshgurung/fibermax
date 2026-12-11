import { tallyRequestSchema } from '@fibermax/api-contract';
import type { TallyResponse, Tweak } from '@fibermax/api-contract';
import fc from 'fast-check';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { exampleFoods, exampleSaid, exampleTweaks } from './onboarding.constants';
import { liveWords, splitSaid, sumGrams } from './onboarding.utils';
import {
  choosePace,
  dayRows,
  fillExampleDay,
  fillExampleTweaks,
  finishOnboarding,
  foodsThrough,
  loadTweaks,
  onboardingState,
  resetOnboarding,
  startDay,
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
vi.mock('expo-audio', () => ({}));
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
      foods: lentilDay.foods.map((food) => ({ ...food, meal: 0 })),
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
  });

  it('keeps every answer when looking back, and knows the day as it stood after each meal', async () => {
    const pasta = { words: 'pasta', label: 'Pasta', grams: 3.5, group: 'grains' } as const;
    api.requestTally
      .mockResolvedValueOnce(lentilDay)
      .mockResolvedValueOnce({ foods: [pasta], totalGrams: 3.5, reply: 'Tasty.' });

    startDay();
    expect(onboardingState().draft.answers).toEqual([]);
    await submitMeal(said, 0);
    await submitMeal('Then pasta for tea.', 1);

    expect(foodsThrough(0)).toEqual(lentilDay.foods);
    expect(foodsThrough(1)).toEqual([...lentilDay.foods, pasta]);
    expect(onboardingState().draft).toMatchObject({
      answers: [
        { said, foods: lentilDay.foods },
        { said: 'Then pasta for tea.', foods: [pasta] },
      ],
      baseGrams: 13,
    });
  });

  it('lists the day so far so that its rows always add up to the fibre shown, whatever was eaten', async () => {
    const anyFood = fc.record({
      words: fc.constant('food'),
      label: fc.string({ unit: 'grapheme', maxLength: 24 }),
      grams: fc.integer({ min: 0, max: 150 }).map((tenths) => tenths / 10),
      group: fc.constantFrom('grains', 'fruit', 'legumes'),
    });
    const anyMeal = fc.record({
      said: fc.string({ unit: 'grapheme', maxLength: 700 }),
      foods: fc.array(anyFood, { maxLength: 9 }),
    });
    const shown = (grams: number) => Math.round(Math.round(grams * 10) / 10);

    await fc.assert(
      fc.asyncProperty(fc.array(anyMeal, { minLength: 1, maxLength: 4 }), async (meals) => {
        api.requestTally.mockReset();
        startDay();
        for (const [index, meal] of meals.entries()) {
          api.requestTally.mockResolvedValue({ foods: meal.foods, totalGrams: 0, reply: '' });
          await submitMeal(meal.said, index);
        }
        const { answers, foods, baseGrams } = onboardingState().draft;

        meals.forEach((_, index) => {
          const rows = dayRows(answers, index);
          const through = foodsThrough(index);
          expect(rows.map((row) => row.said)).toEqual(
            answers.slice(0, index + 1).map((answer) => answer.said),
          );
          expect(rows.every((row) => row.grams >= 0)).toBe(true);
          expect(sumGrams(rows)).toBe(shown(sumGrams(through)));
          expect(foods.slice(0, through.length)).toEqual(through);
        });
        expect(sumGrams(dayRows(answers, meals.length - 1))).toBe(baseGrams);
        expect(onboardingState().draft.answers).toBe(answers);
      }),
    );
  });

  it('highlights the food that was named, even after a letter whose lower case is longer', () => {
    const oats = { words: 'OATS', label: 'Oats', grams: 4, group: 'grains' } as const;
    const nuts = { words: 'nuts', label: 'Nuts', grams: 2, group: 'nuts-seeds' } as const;

    const pieces = splitSaid('İn İzmir I had oats, and nuts.', [oats, nuts]);

    expect(pieces.filter((piece) => piece.food !== null)).toMatchObject([
      { text: 'oats', food: 0 },
      { text: 'nuts', food: 1 },
    ]);
    expect(pieces.map((piece) => piece.text).join(' ')).toBe('İn İzmir I had oats and nuts');
  });

  it('shows only as many spoken words as the stage has room for, never losing a food', () => {
    const letters = (pieces: readonly { text: string }[]) =>
      pieces.reduce((sum, piece) => sum + piece.text.length + 1, 0);
    const ramble = 'and then some more of the same thing again '.repeat(12);
    const oats = { words: 'oats', label: 'Oats', grams: 4, group: 'grains' } as const;
    const figs = { words: 'figs', label: 'Figs', grams: 3, group: 'fruit' } as const;

    const live = liveWords(`${ramble}and figs`);
    const round = splitSaid(`oats ${ramble}and figs`, [oats, figs]);

    expect(letters(live)).toBeLessThanOrEqual(88);
    expect(live.at(-1)?.text).toBe('figs');
    expect(live.length).toBeGreaterThan(10);
    expect(letters(round)).toBeLessThanOrEqual(88);
    expect(round.filter((piece) => piece.food !== null).map((piece) => piece.text)).toEqual([
      'oats',
      'figs',
    ]);
    expect(round.length).toBeGreaterThan(10);
  });

  it('counts a meal longer than the tally accepts by sending as many whole words as fit', async () => {
    api.requestTally.mockResolvedValue(lentilDay);
    const rambling = `${said} ${'and then some more porridge '.repeat(30)}`;

    const answer = await submitMeal(rambling, 0);

    const sent = api.requestTally.mock.calls[0]?.[0] ?? '';
    expect(tallyRequestSchema.safeParse({ said: sent }).success).toBe(true);
    expect(rambling.startsWith(`${sent} `)).toBe(true);
    expect(sent.length).toBeGreaterThan(560);
    expect(answer).toEqual({ said: sent, foods: lentilDay.foods });
    expect(onboardingState().tally).toBe('idle');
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
        foods: exampleFoods.map((food, meal) => ({ ...food, meal })),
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
      expect.objectContaining({
        foods: lentilDay.foods.map((food) => ({ ...food, meal: 0 })),
        tweaks: exampleTweaks,
      }),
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
