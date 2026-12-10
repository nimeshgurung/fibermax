import { voiceTokenResponseSchema } from '@fibermax/api-contract';
import { z } from 'zod';

export const deepgramGrantSchema = z
  .object({ access_token: z.string(), expires_in: z.number() })
  .transform((grant) => ({ token: grant.access_token, expiresIn: grant.expires_in }))
  .pipe(voiceTokenResponseSchema);
