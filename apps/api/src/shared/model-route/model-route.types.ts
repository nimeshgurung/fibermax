import type { z } from 'zod';

type ModelPrompt = {
  name: string;
  system: string;
};

export type ModelRouteOptions<Body, Output> = {
  path: string;
  request: z.ZodType<Body>;
  response: z.ZodType<Output>;
  prompt: ModelPrompt;
  toUserMessage: (body: Body) => string;
  settle?: (output: Output, body: Body) => Output;
};
