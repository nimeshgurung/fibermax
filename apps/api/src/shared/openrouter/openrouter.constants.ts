export const openRouterUrl = 'https://openrouter.ai/api/v1/chat/completions';

export const openRouterModel = 'anthropic/claude-haiku-5.5';

export const openRouterTitle = 'FiberMax';

export const openRouterTimeoutMs = 20_000;

export const openRouterMaxAttempts = 2;

export const openRouterMaxTokens = 1_200;

export const unsupportedSchemaKeywords = [
  '$schema',
  'minimum',
  'maximum',
  'exclusiveMinimum',
  'exclusiveMaximum',
  'minLength',
  'maxLength',
  'minItems',
  'maxItems',
  'pattern',
  'format',
] as const;
