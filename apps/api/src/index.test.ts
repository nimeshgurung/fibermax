import fc from 'fast-check';
import { afterEach, describe, expect, it, vi } from 'vitest';
import app from './index';
import { modelError, silenceErrorLogs } from './shared/testing';

describe('worker', () => {
  it('answers the health check', async () => {
    const response = await app.request('/health');

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
  });

  it('lets any origin call the onboarding routes', async () => {
    const response = await app.request('/onboarding/tally', {
      method: 'OPTIONS',
      headers: {
        Origin: 'http://localhost:8081',
        'Access-Control-Request-Method': 'POST',
        'Access-Control-Request-Headers': 'Content-Type',
      },
    });

    expect(response.status).toBe(204);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe('*');
    expect(response.headers.get('Access-Control-Allow-Methods')).toContain('POST');
  });

  it('answers unknown paths with a JSON error', async () => {
    const response = await app.request('/nope');

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: 'Not found.' });
  });
});

describe('worker under any request', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('answers any body on any route with JSON, and fails only upstream', async () => {
    silenceErrorLogs();
    vi.stubGlobal(
      'fetch',
      vi.fn<typeof fetch>(() => Promise.resolve(modelError(401, 'authentication_error'))),
    );
    const env = { ANTHROPIC_API_KEY: 'test-only', DEEPGRAM_API_KEY: 'test-only' };
    const body = fc.oneof(
      fc.jsonValue().map((value) => JSON.stringify(value)),
      fc.string({ unit: 'grapheme', maxLength: 400 }),
      fc
        .record({ said: fc.jsonValue(), foods: fc.jsonValue(), goalGrams: fc.jsonValue() })
        .map((value) => JSON.stringify(value)),
      fc.constantFrom('', '{', 'null', '[]', '{"said":"  \u0000  "}', '{"said":"🥦🥦🥦"}'),
    );
    const route = fc.constantFrom('/onboarding/tally', '/onboarding/tweaks', '/voice/token', '/');
    const method = fc.constantFrom('POST', 'GET', 'PUT');
    await fc.assert(
      fc.asyncProperty(route, method, body, async (path, verb, text) => {
        const response = await app.request(
          path,
          {
            method: verb,
            headers: { 'Content-Type': 'application/json' },
            body: verb === 'GET' ? undefined : text,
          },
          env,
        );
        expect([200, 400, 404, 413, 502]).toContain(response.status);
        expect(await response.json()).toBeTypeOf('object');
      }),
      { seed: 20261211, numRuns: 400 },
    );
  });
});
