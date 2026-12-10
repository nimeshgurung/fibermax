import { onboardingRoutes, tallyRequestSchema, tallyResponseSchema } from '@fibermax/api-contract';
import { createModelRoute } from '../../shared/model-route';
import { tallyPrompt } from './tally.constants';
import { settleTally, tallyUserMessage } from './tally.utils';

export const tallyRoute = createModelRoute({
  path: onboardingRoutes.tally,
  request: tallyRequestSchema,
  response: tallyResponseSchema,
  prompt: tallyPrompt,
  toUserMessage: tallyUserMessage,
  settle: settleTally,
});
