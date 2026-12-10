import { describe, expect, it } from 'vitest';
import { inlineConfirmTiming } from './inline-confirm.constants';
import { confirmTimeout, nextConfirmState } from './inline-confirm.utils';

describe('nextConfirmState', () => {
  it('asks on the first tap and closes the question on a second tap of the row', () => {
    expect(nextConfirmState('idle', 'request')).toBe('asking');
    expect(nextConfirmState('asking', 'request')).toBe('idle');
    expect(nextConfirmState('done', 'request')).toBe('asking');
  });

  it('only acts once the question is showing', () => {
    expect(nextConfirmState('asking', 'confirm')).toBe('done');
    expect(nextConfirmState('idle', 'confirm')).toBe('idle');
    expect(nextConfirmState('done', 'confirm')).toBe('done');
  });

  it('goes back to rest on cancel or when time runs out', () => {
    expect(nextConfirmState('asking', 'cancel')).toBe('idle');
    expect(nextConfirmState('asking', 'expire')).toBe('idle');
    expect(nextConfirmState('done', 'expire')).toBe('idle');
  });
});

describe('confirmTimeout', () => {
  it('closes an unanswered question after the asking window', () => {
    expect(confirmTimeout('asking', false)).toBe(inlineConfirmTiming.askingWindow);
  });

  it('never rushes someone using a screen reader', () => {
    expect(confirmTimeout('asking', true)).toBeNull();
  });

  it('shows the done message briefly, then rests', () => {
    expect(confirmTimeout('done', false)).toBe(inlineConfirmTiming.doneVisible);
    expect(confirmTimeout('done', true)).toBe(inlineConfirmTiming.doneVisible);
    expect(confirmTimeout('idle', false)).toBeNull();
  });
});
