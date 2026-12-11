import { z } from 'zod';
import { tallySaidLength } from './onboarding.constants';

export const foodGroups = [
  'grains',
  'legumes',
  'vegetables',
  'fruit',
  'nuts-seeds',
  'not-plant',
] as const;

export const foodGroupSchema = z.enum(foodGroups);

export const tallyRequestSchema = z.object({
  said: z.string().trim().min(tallySaidLength.min).max(tallySaidLength.max),
});

export const tallyFoodSchema = z.object({
  words: z.string().min(1),
  label: z.string().min(1).max(40),
  grams: z.number().min(0).max(40),
  group: foodGroupSchema,
});

export const tallyResponseSchema = z.object({
  foods: z.array(tallyFoodSchema).max(8),
  totalGrams: z.number().min(0),
  reply: z.string().max(120),
});

export const tweaksRequestSchema = z.object({
  foods: z.array(tallyFoodSchema).max(8),
  goalGrams: z.number().min(10).max(60),
});

export const tweakSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(40),
  why: z.string().min(1).max(90),
  grams: z.number().min(1).max(15),
  group: foodGroupSchema,
  replaces: z.string().max(40).nullable(),
});

export const tweaksResponseSchema = z.object({
  tweaks: z.array(tweakSchema).min(1).max(8),
});

export const voiceTokenResponseSchema = z.object({
  token: z.string().min(1),
  expiresIn: z.number().positive(),
});

export const apiErrorSchema = z.object({
  error: z.string(),
});
