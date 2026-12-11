import { foodGroups } from '@fibermax/api-contract';
import { z } from 'zod';

const grams = z.number().min(0);
const group = z.enum(foodGroups);

export const savedProfileSchema = z.object({
  onboarded: z.boolean(),
  said: z.string(),
  foods: z.array(
    z.object({
      words: z.string(),
      label: z.string(),
      grams,
      group,
      meal: z.number().int().min(0).optional(),
    }),
  ),
  baseGrams: grams,
  goalGrams: z.number().positive(),
  tweaks: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      why: z.string(),
      grams,
      group,
      replaces: z.string().nullable(),
    }),
  ),
  pace: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  talksBack: z.boolean(),
});
