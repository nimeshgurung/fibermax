import type { z } from 'zod';

export type ChatMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

export type StructuredRequest<Output> = {
  apiKey: string;
  referer: string;
  name: string;
  schema: z.ZodType<Output>;
  system: string;
  user: string;
};

export type StructuredResult<Output> = { ok: true; value: Output } | { ok: false; error: string };

export type CompletionResult = { ok: true; content: string } | { ok: false; error: string };
