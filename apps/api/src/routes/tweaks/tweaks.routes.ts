import {
  onboardingRoutes,
  tweaksRequestSchema,
  tweaksResponseSchema,
} from '@fibermax/api-contract';
import { createModelRoute } from '../../shared/model-route';
import { tweaksPrompt } from './tweaks.constants';
import { settleTweaks, tweaksUserMessage } from './tweaks.utils';

export const tweaksRoute = createModelRoute({
  path: onboardingRoutes.tweaks,
  request: tweaksRequestSchema,
  response: tweaksResponseSchema,
  prompt: tweaksPrompt,
  toUserMessage: tweaksUserMessage,
  settle: settleTweaks,
});
