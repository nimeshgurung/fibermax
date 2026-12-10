import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { completion, mockFetch, sentBody, silenceErrorLogs } from '../testing';
import { completeStructured } from './index';

const answerSchema = z.object({
  reply: z.string().min(1).max(40),
  grams: z.number().min(0).max(10),
});

const request = {
  apiKey: 'test-only-openrouter-key',
  referer: 'https://api.example.test',
  name: 'answer',
  schema: answerSchema,
  system: 'Answer briefly.',
  user: 'Porridge',
};

beforeEach(silenceErrorLogs);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('completeStructured', () => {
  it('asks for strict structured output and returns the validated answer', async () => {
    const fetchMock = mockFetch(completion({ reply: 'Lovely', grams: 4 }));
    const result = await completeStructured(request);

    expect(result).toEqual({ ok: true, value: { reply: 'Lovely', grams: 4 } });
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    const headers = new Headers(init?.headers);
    const body = sentBody(fetchMock);
    expect(url).toBe('https://openrouter.ai/api/v1/chat/completions');
    expect(headers.get('Authorization')).toBe('Bearer test-only-openrouter-key');
    expect(headers.get('HTTP-Referer')).toBe('https://api.example.test');
    expect(headers.get('X-Title')).toBe('FiberMax');
    expect(body.model).toBe('anthropic/claude-haiku-5.5');
    expect(body.response_format).toEqual({
      type: 'json_schema',
      json_schema: {
        name: 'answer',
        strict: true,
        schema: {
          type: 'object',
          properties: { reply: { type: 'string' }, grams: { type: 'number' } },
          required: ['reply', 'grams'],
          additionalProperties: false,
        },
      },
    });
  });

  it('retries once with the problem when the first answer is invalid', async () => {
    const fetchMock = mockFetch(
      completion({ reply: 'Lovely', grams: 99 }),
      completion({ reply: 'Lovely', grams: 9 }),
    );
    const result = await completeStructured(request);

    expect(result).toEqual({ ok: true, value: { reply: 'Lovely', grams: 9 } });
    const retry = sentBody(fetchMock, 1).messages as { role: string; content: string }[];
    expect(retry.map((message) => message.role)).toEqual(['system', 'user', 'assistant', 'user']);
    expect(retry[3]?.content).toContain('grams');
  });

  it('gives up after two answers that are not usable JSON', async () => {
    const fetchMock = mockFetch(completion('not json'), completion(''));
    const result = await completeStructured(request);

    expect(result.ok).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('fails without retrying when OpenRouter answers with an error', async () => {
    const fetchMock = mockFetch(new Response('overloaded', { status: 503 }));
    const result = await completeStructured(request);

    expect(result.ok).toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('fails when OpenRouter cannot be reached', async () => {
    const fetchMock = mockFetch();
    fetchMock.mockRejectedValueOnce(new TypeError('network down'));
    const result = await completeStructured(request);

    expect(result).toEqual({ ok: false, error: 'Could not reach the model service.' });
  });
});
