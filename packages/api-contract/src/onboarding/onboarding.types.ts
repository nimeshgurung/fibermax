import type { z } from 'zod';
import type {
  foodGroupSchema,
  tallyFoodSchema,
  tallyRequestSchema,
  tallyResponseSchema,
  tweakSchema,
  tweaksRequestSchema,
  tweaksResponseSchema,
  voiceTokenResponseSchema,
} from './onboarding.schema';

export type FoodGroup = z.infer<typeof foodGroupSchema>;
export type TallyRequest = z.infer<typeof tallyRequestSchema>;
export type TallyFood = z.infer<typeof tallyFoodSchema>;
export type TallyResponse = z.infer<typeof tallyResponseSchema>;
export type TweaksRequest = z.infer<typeof tweaksRequestSchema>;
export type Tweak = z.infer<typeof tweakSchema>;
export type TweaksResponse = z.infer<typeof tweaksResponseSchema>;
export type VoiceTokenResponse = z.infer<typeof voiceTokenResponseSchema>;
