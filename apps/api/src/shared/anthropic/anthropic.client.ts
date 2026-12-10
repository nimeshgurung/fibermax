import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import {
  anthropicErrors,
  anthropicMaxAttempts,
  anthropicMaxTokens,
  anthropicModel,
  anthropicTimeoutMs,
} from './anthropic.constants';
import type { AttemptResult, StructuredRequest, StructuredResult } from './anthropic.types';

type Attempt<Output> = {
  client: Anthropic;
  request: StructuredRequest<Output>;
  user: string;
  signal: AbortSignal;
};

const unusableStops = new Set(['refusal', 'max_tokens']);

function upstreamFailure(error: Error & { status?: number | undefined }): string {
  console.error('anthropic request failed', error.status, error.message);
  const timedOut =
    error instanceof Anthropic.APIConnectionTimeoutError ||
    error instanceof Anthropic.APIUserAbortError;
  return timedOut ? anthropicErrors.timedOut : anthropicErrors.unreachable;
}

async function attempt<Output>({
  client,
  request,
  user,
  signal,
}: Attempt<Output>): Promise<AttemptResult<Output>> {
  try {
    const response = await client.messages.parse(
      {
        model: anthropicModel,
        max_tokens: anthropicMaxTokens,
        output_config: { effort: 'low', format: zodOutputFormat(request.schema) },
        system: request.system,
        messages: [{ role: 'user', content: user }],
      },
      { signal },
    );
    if (response.stop_reason && unusableStops.has(response.stop_reason)) {
      return { kind: 'invalid', problem: `The answer stopped early (${response.stop_reason}).` };
    }
    if (response.parsed_output === null)
      return { kind: 'invalid', problem: 'There was no answer.' };
    return { kind: 'answered', value: response.parsed_output };
  } catch (error) {
    if (error instanceof Anthropic.APIError)
      return { kind: 'failed', error: upstreamFailure(error) };
    if (error instanceof Anthropic.AnthropicError)
      return { kind: 'invalid', problem: error.message };
    throw error;
  }
}

function withProblem(user: string, problem: string): string {
  return `${user}\n\nYour last answer could not be used:\n${problem}\nAnswer again, following the schema exactly.`;
}

export async function completeStructured<Output>(
  request: StructuredRequest<Output>,
): Promise<StructuredResult<Output>> {
  const client = new Anthropic({
    apiKey: request.apiKey,
    maxRetries: 0,
    timeout: anthropicTimeoutMs,
    fetch: request.fetch ?? ((input, init) => fetch(input, init)),
  });
  const signal = AbortSignal.timeout(anthropicTimeoutMs);
  let user = request.user;
  for (let count = 1; count <= anthropicMaxAttempts; count += 1) {
    const result = await attempt({ client, request, user, signal });
    if (result.kind === 'answered') return { ok: true, value: result.value };
    if (result.kind === 'failed') return { ok: false, error: result.error };
    console.error('anthropic output was invalid', {
      name: request.name,
      count,
      problem: result.problem,
    });
    user = withProblem(request.user, result.problem);
  }
  return { ok: false, error: anthropicErrors.unusable };
}
