export const deepgramGrantUrl = 'https://api.deepgram.com/v1/auth/grant';

export const voiceTokenTtlSeconds = 30;

export const deepgramTimeoutMs = 10_000;

export const deepgramMaxAttempts = 2;

export const voiceTokenErrors = {
  missingKey: 'The server is missing its voice key.',
  unavailable: 'Voice is not available right now.',
} as const;
