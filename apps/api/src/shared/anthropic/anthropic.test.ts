import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { modelError, modelReply, silenceErrorLogs } from '../testing';
import { completeStructured } from './index';

const answerSchema = z.object({
  reply: z.string().min(1).max(40),
  grams: z.number().min(0).max(10),
});

function ask(...responses: Response[]) {
  const fetchMock = vi.fn<typeof fetch>();
  for (const response of responses) fetchMock.mockResolvedValueOnce(response);
  const result = completeStructured({
    apiKey: 'test-only-anthropic-key',
    name: 'answer',
    schema: answerSchema,
    system: 'Answer briefly.',
    user: 'Porridge',
    fetch: fetchMock,
  });
  return { fetchMock, result };
}

function sent(fetchMock: ReturnType<typeof vi.fn<typeof fetch>>, call = 0) {
  const [url, init] = fetchMock.mock.calls[call] ?? [];
  const body = typeof init?.body === 'string' ? init.body : '{}';
  return {
    url: url instanceof Request ? url.url : url?.toString(),
    headers: new Headers(init?.headers),
    body: JSON.parse(body) as Record<string, unknown>,
  };
}

beforeEach(silenceErrorLogs);

afterEach(() => {
  vi.restoreAllMocks();
});

describe('completeStructured', () => {
  it('asks Claude for structured output and returns the validated answer', async () => {
    const { fetchMock, result } = ask(modelReply({ reply: 'Lovely', grams: 4 }));

    expect(await result).toEqual({ ok: true, value: { reply: 'Lovely', grams: 4 } });
    const request = sent(fetchMock);
    expect(request.url).toBe('https://api.anthropic.com/v1/messages');
    expect(request.headers.get('authorization')).toBe('Bearer test-only-anthropic-key');
    expect(request.body).toMatchObject({
      model: 'claude-haiku-5-5',
      max_tokens: 2_000,
      system: 'Answer briefly.',
      messages: [{ role: 'user', content: 'Porridge' }],
      output_config: { effort: 'low', format: { type: 'json_schema' } },
    });
    expect(request.body).not.toHaveProperty('thinking');
    expect(request.body).not.toHaveProperty('temperature');
  });

  it('retries once with the problem added when the first answer is invalid', async () => {
    const { fetchMock, result } = ask(
      modelReply({ reply: 'Lovely', grams: 99 }),
      modelReply({ reply: 'Lovely', grams: 9 }),
    );

    expect(await result).toEqual({ ok: true, value: { reply: 'Lovely', grams: 9 } });
    const retry = sent(fetchMock, 1).body.messages as { role: string; content: string }[];
    expect(retry).toHaveLength(1);
    expect(retry[0]?.content).toContain('Porridge');
    expect(retry[0]?.content).toContain('grams');
  });

  it('treats a refusal or a cut-off answer as invalid', async () => {
    const { fetchMock, result } = ask(
      modelReply({ reply: 'Lovely', grams: 4 }, 'refusal'),
      modelReply('{"reply": "Lov', 'max_tokens'),
    );

    expect(await result).toEqual({ ok: false, error: 'The model did not give a usable answer.' });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('gives up after two answers that are not usable JSON', async () => {
    const { fetchMock, result } = ask(modelReply('not json'), modelReply(''));

    expect((await result).ok).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('fails without retrying when the API answers with an error', async () => {
    const { fetchMock, result } = ask(modelError(529, 'overloaded_error'));

    expect(await result).toEqual({ ok: false, error: 'Could not reach the model service.' });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('fails when the API cannot be reached', async () => {
    const { fetchMock, result } = ask();
    fetchMock.mockRejectedValueOnce(new TypeError('network down'));

    expect(await result).toEqual({ ok: false, error: 'Could not reach the model service.' });
  });
});
