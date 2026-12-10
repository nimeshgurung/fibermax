import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  mockFetch,
  modelError,
  modelReply,
  postJson,
  sentBody,
  silenceErrorLogs,
} from '../../shared/testing';
import { tallyRoute } from './index';

const said = 'Porridge for breakfast, a ham sandwich and crisps for lunch, then pasta.';

const goodTally = {
  foods: [
    { words: 'Porridge', label: 'Porridge', grams: 4, group: 'grains' },
    { words: 'ham sandwich', label: 'Ham sandwich', grams: 2.5, group: 'grains' },
    { words: 'crisps', label: 'Crisps', grams: 1, group: 'not-plant' },
    { words: 'pasta', label: 'Pasta', grams: 3, group: 'grains' },
  ],
  totalGrams: 10.5,
  reply: 'Lovely start to the day!',
};

const post = (body: unknown) => postJson(tallyRoute, '/onboarding/tally', body);

beforeEach(silenceErrorLogs);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /onboarding/tally', () => {
  it('returns the tally for what was said', async () => {
    const fetchMock = mockFetch(modelReply(goodTally));
    const response = await post({ said });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(goodTally);
    expect(JSON.stringify(sentBody(fetchMock).messages)).toContain('ham sandwich');
  });

  it('keeps only foods found in what was said and adds up the total itself', async () => {
    mockFetch(
      modelReply({
        ...goodTally,
        foods: [
          { words: 'porridge', label: 'Porridge', grams: 4.04, group: 'grains' },
          { words: 'lentil soup', label: 'Lentil soup', grams: 6, group: 'legumes' },
        ],
        totalGrams: 99,
      }),
    );
    const body = await (await post({ said })).json<typeof goodTally>();

    expect(body.foods).toEqual([
      { words: 'Porridge', label: 'Porridge', grams: 4, group: 'grains' },
    ]);
    expect(body.totalGrams).toBe(4);
  });

  it('retries once when the first answer breaks the contract', async () => {
    const fetchMock = mockFetch(
      modelReply({ foods: [{ words: 'Porridge', grams: 4 }], reply: 'Hi' }),
      modelReply(goodTally),
    );
    const response = await post({ said });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(goodTally);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returns a 502 when the model keeps breaking the contract', async () => {
    mockFetch(modelReply('not json'), modelReply({ foods: 'none' }));
    const response = await post({ said });

    expect(response.status).toBe(502);
    expect(await response.json()).toHaveProperty('error');
  });

  it('returns a 502 when the model service fails', async () => {
    mockFetch(modelError(529, 'overloaded_error'));
    const response = await post({ said });

    expect(response.status).toBe(502);
    expect(await response.json()).toHaveProperty('error');
  });

  it('rejects a body that breaks the contract without calling the model', async () => {
    const fetchMock = mockFetch();
    const response = await post({ said: ' ' });

    expect(response.status).toBe(400);
    expect(await response.json()).toHaveProperty('error');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects a body that is not JSON', async () => {
    const response = await post('said=porridge');

    expect(response.status).toBe(400);
  });

  it('rejects a body over 8 KB', async () => {
    const response = await post({ said: 'beans '.repeat(2_000) });

    expect(response.status).toBe(413);
    expect(await response.json()).toHaveProperty('error');
  });

  it('fails clearly when the model key is missing', async () => {
    const response = await postJson(tallyRoute, '/onboarding/tally', { said }, {});

    expect(response.status).toBe(500);
  });
});
