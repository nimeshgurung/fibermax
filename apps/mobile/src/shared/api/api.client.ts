import {
  apiErrorSchema,
  dailyGoalGrams,
  onboardingRoutes,
  tallyResponseSchema,
  tweaksResponseSchema,
  voiceTokenResponseSchema,
} from '@fibermax/api-contract';
import type { TallyFood, TallyResponse, Tweak, VoiceTokenResponse } from '@fibermax/api-contract';

type ParseResult<Value> = { success: boolean; data?: Value };

type ResponseSchema<Value> = { safeParse: (input: unknown) => ParseResult<Value> };

type ApiFailure = 'offline' | 'timeout' | 'server' | 'unreadable';

const REQUEST_TIMEOUT_MS = 20_000;
const LOCAL_WORKER_URL = 'http://localhost:8787';

class ApiError extends Error {
  readonly failure: ApiFailure;

  constructor(failure: ApiFailure, message: string) {
    super(message);
    this.name = 'ApiError';
    this.failure = failure;
  }
}

function apiBaseUrl(): string {
  const configured: unknown = process.env.EXPO_PUBLIC_API_URL;
  const url = typeof configured === 'string' ? configured.trim() : '';
  return (url.length > 0 ? url : LOCAL_WORKER_URL).replace(/\/+$/, '');
}

function linkAbort(outer: AbortSignal | undefined, inner: AbortController): () => void {
  if (!outer) return () => undefined;
  const forward = () => {
    inner.abort();
  };
  if (outer.aborted) forward();
  outer.addEventListener('abort', forward);
  return () => {
    outer.removeEventListener('abort', forward);
  };
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return (await response.json()) as unknown;
  } catch {
    throw new ApiError(
      'unreadable',
      `The server sent something that is not JSON (${response.status}).`,
    );
  }
}

function serverMessage(body: unknown, status: number): string {
  const parsed = apiErrorSchema.safeParse(body);
  return parsed.success ? parsed.data.error : `The server answered ${status}.`;
}

async function send(path: string, body: unknown, signal: AbortSignal): Promise<Response> {
  try {
    return await fetch(`${apiBaseUrl()}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new ApiError('offline', 'Could not reach the server.');
  }
}

async function postJson<Value>(
  path: string,
  body: unknown,
  schema: ResponseSchema<Value>,
  outer?: AbortSignal,
): Promise<Value> {
  const controller = new AbortController();
  const deadline = { passed: false };
  const timer = setTimeout(() => {
    deadline.passed = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);
  const unlink = linkAbort(outer, controller);
  try {
    const response = await send(path, body, controller.signal);
    const json = await readJson(response);
    if (!response.ok) throw new ApiError('server', serverMessage(json, response.status));
    const parsed = schema.safeParse(json);
    if (!parsed.success || parsed.data === undefined) {
      throw new ApiError('unreadable', `The answer from ${path} did not match the contract.`);
    }
    return parsed.data;
  } catch (error) {
    if (deadline.passed) throw new ApiError('timeout', `${path} took longer than 20 seconds.`);
    throw error;
  } finally {
    clearTimeout(timer);
    unlink();
  }
}

export function requestTally(said: string, signal?: AbortSignal): Promise<TallyResponse> {
  return postJson(onboardingRoutes.tally, { said }, tallyResponseSchema, signal);
}

export async function requestTweaks(
  foods: readonly TallyFood[],
  signal?: AbortSignal,
): Promise<readonly Tweak[]> {
  const body = { foods, goalGrams: dailyGoalGrams };
  const { tweaks } = await postJson(onboardingRoutes.tweaks, body, tweaksResponseSchema, signal);
  return tweaks;
}

export function requestVoiceToken(signal?: AbortSignal): Promise<VoiceTokenResponse> {
  return postJson(onboardingRoutes.voiceToken, {}, voiceTokenResponseSchema, signal);
}
