import fc from 'fast-check';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  mockFetch,
  modelError,
  modelReply,
  postJson,
  sentBody,
  silenceErrorLogs,
} from '../../shared/testing';
import { tweaksRoute } from './index';

const request = {
  foods: [
    { words: 'Porridge', label: 'Porridge', grams: 4, group: 'grains' },
    { words: 'white toast', label: 'White toast', grams: 1.5, group: 'grains' },
  ],
  goalGrams: 30,
};

const seedsOnPorridge = {
  id: 'seeds-on-porridge',
  title: 'Seeds on your porridge',
  why: 'A spoon of seeds adds crunch and fibre.',
  grams: 3,
  group: 'nuts-seeds',
  replaces: null,
};

const wholemealToast = {
  id: 'wholemeal-toast',
  title: 'Wholemeal toast instead',
  why: 'Same toast, more of the grain kept in.',
  grams: 2.5,
  group: 'grains',
  replaces: 'White toast',
};

const post = (body: unknown) => postJson(tweaksRoute, '/onboarding/tweaks', body);

beforeEach(silenceErrorLogs);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /onboarding/tweaks', () => {
  it('returns the model tweaks when they match the contract', async () => {
    const fetchMock = mockFetch(modelReply({ tweaks: [seedsOnPorridge, wholemealToast] }));
    const response = await post(request);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ tweaks: [seedsOnPorridge, wholemealToast] });
    const messages = sentBody(fetchMock).messages as { content: string }[];
    expect(JSON.parse(messages[0]?.content ?? '')).toMatchObject({
      totalGrams: 5.5,
      goalGrams: 30,
    });
  });

  it('retries once when the first answer breaks the contract', async () => {
    const fetchMock = mockFetch(
      modelReply({ tweaks: [] }),
      modelReply({ tweaks: [seedsOnPorridge] }),
    );
    const response = await post(request);

    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returns a 502 when the model service fails', async () => {
    mockFetch(modelError(401, 'authentication_error'));
    const response = await post(request);

    expect(response.status).toBe(502);
    expect(await response.json()).toHaveProperty('error');
  });

  it('keeps tweak ids unique', async () => {
    mockFetch(modelReply({ tweaks: [seedsOnPorridge, seedsOnPorridge] }));
    const response = await post(request);
    const body = await response.json<{ tweaks: { id: string }[] }>();

    expect(body.tweaks.map((tweak) => tweak.id)).toEqual([
      'seeds-on-porridge',
      'seeds-on-porridge-2',
    ]);
  });

  it('rejects a goal outside the contract', async () => {
    const fetchMock = mockFetch();
    const response = await post({ ...request, goalGrams: 500 });

    expect(response.status).toBe(400);
    expect(await response.json()).toHaveProperty('error');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('keeps tweak ids unique whatever ids the model picks', async () => {
    const ids = fc.array(fc.constantFrom('a', 'a-2', 'a-3', 'a-2-3', 'b', 'b-1'), {
      minLength: 1,
      maxLength: 8,
    });
    await fc.assert(
      fc.asyncProperty(ids, async (picked) => {
        mockFetch(modelReply({ tweaks: picked.map((id) => ({ ...seedsOnPorridge, id })) }));
        const body = await (await post(request)).json<{ tweaks: { id: string }[] }>();
        const settled = body.tweaks.map((tweak) => tweak.id);
        expect(new Set(settled).size).toBe(picked.length);
      }),
      { seed: 20261211, numRuns: 400 },
    );
  });
});
