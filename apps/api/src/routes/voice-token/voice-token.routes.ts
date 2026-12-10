import { onboardingRoutes } from '@fibermax/api-contract';
import { Hono } from 'hono';
import type { ApiEnv } from '../../shared/worker-env';
import { requestVoiceToken } from './voice-token.client';
import { voiceTokenErrors } from './voice-token.constants';

export const voiceTokenRoute = new Hono<ApiEnv>().post(onboardingRoutes.voiceToken, async (c) => {
  const apiKey = c.env.DEEPGRAM_API_KEY;
  if (!apiKey) return c.json({ error: voiceTokenErrors.missingKey }, 500);
  const token = await requestVoiceToken(apiKey);
  if (!token) return c.json({ error: voiceTokenErrors.unavailable }, 502);
  return c.json(token, 200);
});
