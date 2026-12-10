import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockFetch, postJson, sentBody, silenceErrorLogs } from '../../shared/testing';
import { voiceTokenRoute } from './index';

const grant = { access_token: 'short-lived-token', expires_in: 30 };
const post = () => postJson(voiceTokenRoute, '/voice/token');

beforeEach(silenceErrorLogs);

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /voice/token', () => {
  it('trades the Deepgram key for a short-lived token', async () => {
    const fetchMock = mockFetch(Response.json(grant));
    const response = await post();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ token: 'short-lived-token', expiresIn: 30 });
    const [url, init] = fetchMock.mock.calls[0] ?? [];
    expect(url).toBe('https://api.deepgram.com/v1/auth/grant');
    expect(new Headers(init?.headers).get('Authorization')).toBe('Token test-only-deepgram-key');
    expect(sentBody(fetchMock)).toEqual({ ttl_seconds: 30 });
  });

  it('asks again once when the first grant is unusable', async () => {
    const fetchMock = mockFetch(Response.json({ expires_in: 30 }), Response.json(grant));
    const response = await post();

    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returns a 502 after two unusable grants', async () => {
    mockFetch(Response.json({}), Response.json({ access_token: '', expires_in: 30 }));
    const response = await post();

    expect(response.status).toBe(502);
    expect(await response.json()).toHaveProperty('error');
  });

  it('returns a 502 without asking again when Deepgram fails', async () => {
    const fetchMock = mockFetch(new Response('forbidden', { status: 403 }));
    const response = await post();

    expect(response.status).toBe(502);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('returns a 502 when Deepgram cannot be reached', async () => {
    const fetchMock = mockFetch();
    fetchMock.mockRejectedValueOnce(new TypeError('network down'));
    const response = await post();

    expect(response.status).toBe(502);
  });

  it('fails clearly when the voice key is missing', async () => {
    const fetchMock = mockFetch();
    const response = await postJson(voiceTokenRoute, '/voice/token', undefined, {
      OPENROUTER_API_KEY: 'test-only-openrouter-key',
    });

    expect(response.status).toBe(500);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
