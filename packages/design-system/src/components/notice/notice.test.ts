import { describe, expect, it } from 'vitest';
import { enqueueNotice, noticeDuration } from '.';

const notice = (id: number, message: string) => ({ id, message });

describe('notice', () => {
  it('shows one notice at a time, skips repeats and drops the oldest waiting when full', () => {
    const kiwi = notice(1, 'Kiwi');
    const pear = notice(2, 'Pear');
    expect(enqueueNotice([], kiwi)).toEqual([kiwi]);
    expect(enqueueNotice([kiwi], pear)).toEqual([kiwi, pear]);
    expect(enqueueNotice([kiwi, pear], notice(3, 'Pear'))).toEqual([kiwi, pear]);
    const full = [notice(1, 'A'), notice(2, 'B'), notice(3, 'C')];
    expect(enqueueNotice(full, notice(4, 'D'), 3).map(({ message }) => message)).toEqual([
      'A',
      'C',
      'D',
    ]);
  });

  it('stays up long enough to read, longer for more words and for screen reader users', () => {
    const short = noticeDuration({ message: 'Kiwi' }, false);
    const longer = noticeDuration({ message: 'Pear instead of crisps', detail: 'today' }, false);
    const endless = noticeDuration({ message: 'word '.repeat(80) }, false);
    expect(longer).toBeGreaterThan(short);
    expect(endless).toBe(noticeDuration({ message: 'word '.repeat(200) }, false));
    expect(noticeDuration({ message: 'Kiwi' }, true)).toBeGreaterThan(short);
  });
});
