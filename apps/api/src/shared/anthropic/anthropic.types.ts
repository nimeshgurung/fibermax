import type { z } from 'zod';

export type StructuredRequest<Output> = {
  apiKey: string;
  name: string;
  schema: z.ZodType<Output>;
  system: string;
  user: string;
  fetch?: typeof fetch;
};

export type StructuredResult<Output> = { ok: true; value: Output } | { ok: false; error: string };

export type AttemptResult<Output> =
  | { kind: 'answered'; value: Output }
  | { kind: 'invalid'; problem: string }
  | { kind: 'failed'; error: string };
