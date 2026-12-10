import type { Hono } from 'hono';
import { vi } from 'vitest';
import type { ApiEnv } from '../worker-env';

type Bindings = ApiEnv['Bindings'];
type RequestableApp = Pick<Hono<ApiEnv>, 'request'>;

const testEnv: Bindings = {
  OPENROUTER_API_KEY: 'test-only-openrouter-key',
  DEEPGRAM_API_KEY: 'test-only-deepgram-key',
};

export function completion(content: unknown): Response {
  const text = typeof content === 'string' ? content : JSON.stringify(content);
  return Response.json({ choices: [{ message: { content: text } }] });
}

export function mockFetch(...responses: Response[]) {
  const fetchMock = vi.fn<typeof fetch>();
  for (const response of responses) fetchMock.mockResolvedValueOnce(response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

export function silenceErrorLogs() {
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
}

export function postJson(app: RequestableApp, path: string, body?: unknown, env?: Bindings) {
  return app.request(
    path,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    },
    env ?? testEnv,
  );
}

export function sentBody(
  fetchMock: ReturnType<typeof mockFetch>,
  call = 0,
): Record<string, unknown> {
  const init = fetchMock.mock.calls[call]?.[1];
  const body = typeof init?.body === 'string' ? init.body : '{}';
  return JSON.parse(body) as Record<string, unknown>;
}
