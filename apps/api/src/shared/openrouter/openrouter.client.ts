import {
  openRouterMaxAttempts,
  openRouterMaxTokens,
  openRouterModel,
  openRouterTimeoutMs,
  openRouterTitle,
  openRouterUrl,
} from './openrouter.constants';
import { completionResponseSchema } from './openrouter.schema';
import type {
  ChatMessage,
  CompletionResult,
  StructuredRequest,
  StructuredResult,
} from './openrouter.types';
import { parseOutput, strictJsonSchema } from './openrouter.utils';

type CompletionCall = {
  request: StructuredRequest<unknown>;
  messages: ChatMessage[];
  schema: Record<string, unknown>;
  signal: AbortSignal;
};

function completionBody({ request, messages, schema }: CompletionCall): string {
  return JSON.stringify({
    model: openRouterModel,
    messages,
    max_tokens: openRouterMaxTokens,
    response_format: {
      type: 'json_schema',
      json_schema: { name: request.name, strict: true, schema },
    },
    provider: { require_parameters: true },
  });
}

async function readCompletion(response: Response): Promise<CompletionResult> {
  if (!response.ok) {
    console.error('openrouter answered', response.status, await response.text());
    return { ok: false, error: 'The model service is not answering right now.' };
  }
  const parsed = completionResponseSchema.safeParse(await response.json().catch(() => null));
  const content = parsed.success ? parsed.data.choices[0]?.message.content : null;
  return { ok: true, content: content ?? '' };
}

async function callCompletion(call: CompletionCall): Promise<CompletionResult> {
  try {
    const response = await fetch(openRouterUrl, {
      method: 'POST',
      signal: call.signal,
      headers: {
        Authorization: `Bearer ${call.request.apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': call.request.referer,
        'X-Title': openRouterTitle,
      },
      body: completionBody(call),
    });
    return await readCompletion(response);
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError';
    console.error('openrouter request failed', error);
    return {
      ok: false,
      error: timedOut ? 'The model took too long to answer.' : 'Could not reach the model service.',
    };
  }
}

function correction(content: string, problem: string): ChatMessage[] {
  return [
    { role: 'assistant', content },
    {
      role: 'user',
      content: `That answer did not match the schema:\n${problem}\nReply again with only the corrected JSON.`,
    },
  ];
}

export async function completeStructured<Output>(
  request: StructuredRequest<Output>,
): Promise<StructuredResult<Output>> {
  const signal = AbortSignal.timeout(openRouterTimeoutMs);
  const schema = strictJsonSchema(request.schema);
  const messages: ChatMessage[] = [
    { role: 'system', content: request.system },
    { role: 'user', content: request.user },
  ];
  for (let attempt = 1; attempt <= openRouterMaxAttempts; attempt += 1) {
    const reply = await callCompletion({ request, messages, schema, signal });
    if (!reply.ok) return reply;
    const output = parseOutput(reply.content, request.schema);
    if (output.ok) return output;
    console.error('openrouter output was invalid', { attempt, problem: output.error });
    messages.push(...correction(reply.content, output.error));
  }
  return { ok: false, error: 'The model did not give a usable answer.' };
}
