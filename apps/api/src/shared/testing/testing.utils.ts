import type { Hono } from 'hono';
import { vi } from 'vitest';
import type { ApiEnv } from '../worker-env';

type Bindings = ApiEnv['Bindings'];
type RequestableApp = Pick<Hono<ApiEnv>, 'request'>;

const testEnv: Bindings = {
  ANTHROPIC_API_KEY: 'test-only-anthropic-key',
  DEEPGRAM_API_KEY: 'test-only-deepgram-key',
};

export function modelReply(content: unknown, stopReason = 'end_turn'): Response {
  const text = typeof content === 'string' ? content : JSON.stringify(content);
  return Response.json({
    id: 'msg_test',
    type: 'message',
    role: 'assistant',
    model: 'claude-haiku-5-5',
    content: [{ type: 'text', text }],
    stop_reason: stopReason,
    stop_sequence: null,
    usage: { input_tokens: 10, output_tokens: 10 },
  });
}

export function modelError(status: number, type: string): Response {
  return Response.json({ type: 'error', error: { type, message: `test ${type}` } }, { status });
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
