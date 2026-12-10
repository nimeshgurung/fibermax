import { describe, expect, it } from 'vitest';
import { confirmTimeout, nextConfirmState } from '.';
import type { InlineConfirmEvent } from '.';

const walk = (events: readonly InlineConfirmEvent[]) =>
  events.reduce<ReturnType<typeof nextConfirmState>>(nextConfirmState, 'idle');

describe('inline confirm', () => {
  it('asks on the first tap, acts only once asked, and goes back to rest', () => {
    expect(walk(['request'])).toBe('asking');
    expect(walk(['request', 'confirm'])).toBe('done');
    expect(walk(['confirm'])).toBe('idle');
    expect(walk(['request', 'request'])).toBe('idle');
    expect(walk(['request', 'cancel'])).toBe('idle');
    expect(walk(['request', 'expire'])).toBe('idle');
    expect(walk(['request', 'confirm', 'expire'])).toBe('idle');
    expect(walk(['request', 'confirm', 'request'])).toBe('asking');
  });

  it('times out an unanswered question, but never rushes someone using a screen reader', () => {
    expect(confirmTimeout('asking', false)).toBeGreaterThan(0);
    expect(confirmTimeout('asking', true)).toBeNull();
    expect(confirmTimeout('done', true)).toBeGreaterThan(0);
    expect(confirmTimeout('idle', false)).toBeNull();
  });
});
