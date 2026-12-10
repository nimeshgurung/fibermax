import { z } from 'zod';
import { unsupportedSchemaKeywords } from './openrouter.constants';
import type { StructuredResult } from './openrouter.types';

const unsupported = new Set<string>(unsupportedSchemaKeywords);

function stripUnsupported(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(stripUnsupported);
  if (typeof node !== 'object' || node === null) return node;
  return Object.fromEntries(
    Object.entries(node)
      .filter(([key]) => !unsupported.has(key))
      .map(([key, value]) => [key, stripUnsupported(value)]),
  );
}

export function strictJsonSchema(schema: z.ZodType): Record<string, unknown> {
  return stripUnsupported(z.toJSONSchema(schema, { target: 'draft-7' })) as Record<string, unknown>;
}

function parseJson(content: string): unknown {
  try {
    return JSON.parse(content);
  } catch {
    return undefined;
  }
}

export function parseOutput<Output>(
  content: string,
  schema: z.ZodType<Output>,
): StructuredResult<Output> {
  const parsed = schema.safeParse(parseJson(content));
  if (parsed.success) return { ok: true, value: parsed.data };
  return { ok: false, error: z.prettifyError(parsed.error) };
}
