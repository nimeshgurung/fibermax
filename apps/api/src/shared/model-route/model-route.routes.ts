import { Hono } from 'hono';
import type { Context } from 'hono';
import { bodyLimit } from 'hono/body-limit';
import { z } from 'zod';
import { completeStructured } from '../openrouter';
import type { ApiEnv } from '../worker-env';
import { maxBodyBytes, routeErrors } from './model-route.constants';
import type { ModelRouteOptions } from './model-route.types';

type BodyResult<Body> = { ok: true; body: Body } | { ok: false; error: string };

async function readBody<Body>(
  c: Context<ApiEnv>,
  schema: z.ZodType<Body>,
): Promise<BodyResult<Body>> {
  const json: unknown = await c.req.json().catch(() => undefined);
  if (json === undefined) return { ok: false, error: routeErrors.notJson };
  const parsed = schema.safeParse(json);
  if (!parsed.success) return { ok: false, error: z.prettifyError(parsed.error) };
  return { ok: true, body: parsed.data };
}

export function createModelRoute<Body, Output>(options: ModelRouteOptions<Body, Output>) {
  const limit = bodyLimit({
    maxSize: maxBodyBytes,
    onError: (c) => c.json({ error: routeErrors.tooLarge }, 413),
  });

  return new Hono<ApiEnv>().post(options.path, limit, async (c) => {
    const read = await readBody(c, options.request);
    if (!read.ok) return c.json({ error: read.error }, 400);
    const apiKey = c.env.OPENROUTER_API_KEY;
    if (!apiKey) return c.json({ error: routeErrors.missingKey }, 500);

    const result = await completeStructured({
      apiKey,
      referer: new URL(c.req.url).origin,
      name: options.prompt.name,
      schema: options.response,
      system: options.prompt.system,
      user: options.toUserMessage(read.body),
    });
    if (!result.ok) return c.json({ error: result.error }, 502);
    const settled = options.settle ? options.settle(result.value, read.body) : result.value;
    return c.json(settled as object, 200);
  });
}
