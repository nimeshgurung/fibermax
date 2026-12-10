import { describe, expect, it } from 'vitest';
import { assertShortCopy, wordCount } from './caption.utils';

describe('short copy', () => {
  it('counts words', () => {
    expect(wordCount('  Max is  hungry ')).toBe(3);
  });

  it('rejects a frame with too many words', () => {
    expect(() => assertShortCopy('one two three four five six seven eight nine')).toThrow();
    expect(assertShortCopy('Max is hungry')).toBe('Max is hungry');
  });
});
