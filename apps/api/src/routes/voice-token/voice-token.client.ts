import type { VoiceTokenResponse } from '@fibermax/api-contract';
import {
  deepgramGrantUrl,
  deepgramMaxAttempts,
  deepgramTimeoutMs,
  voiceTokenTtlSeconds,
} from './voice-token.constants';
import { deepgramGrantSchema } from './voice-token.schema';

type GrantAttempt =
  { kind: 'granted'; value: VoiceTokenResponse } | { kind: 'invalid' } | { kind: 'failed' };

async function attemptGrant(apiKey: string, signal: AbortSignal): Promise<GrantAttempt> {
  try {
    const response = await fetch(deepgramGrantUrl, {
      method: 'POST',
      signal,
      headers: { Authorization: `Token ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ttl_seconds: voiceTokenTtlSeconds }),
    });
    if (!response.ok) {
      console.error('deepgram grant answered', response.status, await response.text());
      return { kind: 'failed' };
    }
    const parsed = deepgramGrantSchema.safeParse(await response.json().catch(() => null));
    return parsed.success ? { kind: 'granted', value: parsed.data } : { kind: 'invalid' };
  } catch (error) {
    console.error('deepgram grant failed', error);
    return { kind: 'failed' };
  }
}

export async function requestVoiceToken(apiKey: string): Promise<VoiceTokenResponse | undefined> {
  const signal = AbortSignal.timeout(deepgramTimeoutMs);
  for (let attempt = 1; attempt <= deepgramMaxAttempts; attempt += 1) {
    const result = await attemptGrant(apiKey, signal);
    if (result.kind === 'granted') return result.value;
    if (result.kind === 'failed') return undefined;
    console.error('deepgram grant was invalid', { attempt });
  }
  return undefined;
}
