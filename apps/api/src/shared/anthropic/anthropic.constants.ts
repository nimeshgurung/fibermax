export const anthropicModel = 'claude-haiku-5-5';

export const anthropicMaxTokens = 2_000;

export const anthropicTimeoutMs = 20_000;

export const anthropicMaxAttempts = 2;

export const anthropicErrors = {
  unreachable: 'Could not reach the model service.',
  timedOut: 'The model took too long to answer.',
  unusable: 'The model did not give a usable answer.',
} as const;
