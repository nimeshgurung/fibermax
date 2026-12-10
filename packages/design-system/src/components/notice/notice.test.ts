import { describe, expect, it } from 'vitest';
import { noticeTiming } from './notice.constants';
import { enqueueNotice, noticeDuration, spokenNotice } from './notice.utils';

const notice = (id: number, message: string) => ({ id, message });

describe('spokenNotice', () => {
  it('reads the detail after the message', () => {
    expect(spokenNotice({ message: 'Pear instead of crisps', detail: 'today' })).toBe(
      'Pear instead of crisps, today',
    );
    expect(spokenNotice({ message: 'New for your collection: kiwi' })).toBe(
      'New for your collection: kiwi',
    );
  });
});

describe('noticeDuration', () => {
  it('stays up long enough to read a short notice', () => {
    expect(noticeDuration({ message: 'Kiwi' }, false)).toBe(noticeTiming.minimum);
  });

  it('grows with the number of words, up to a ceiling', () => {
    const words = 'one two three four five six seven eight';
    expect(noticeDuration({ message: words }, false)).toBe(
      noticeTiming.base + 8 * noticeTiming.perWord,
    );
    expect(noticeDuration({ message: words.repeat(10) }, false)).toBe(noticeTiming.maximum);
  });

  it('gives screen reader users longer', () => {
    expect(noticeDuration({ message: 'Kiwi' }, true)).toBe(
      noticeTiming.minimum * noticeTiming.screenReaderFactor,
    );
  });
});

describe('enqueueNotice', () => {
  it('shows a notice straight away when nothing is showing', () => {
    expect(enqueueNotice([], notice(1, 'Kiwi'))).toEqual([notice(1, 'Kiwi')]);
  });

  it('waits behind the one showing', () => {
    expect(enqueueNotice([notice(1, 'Kiwi')], notice(2, 'Pear'))).toEqual([
      notice(1, 'Kiwi'),
      notice(2, 'Pear'),
    ]);
  });

  it('ignores a repeat of a notice already queued', () => {
    const queue = [notice(1, 'Kiwi'), notice(2, 'Pear')];
    expect(enqueueNotice(queue, notice(3, 'Pear'))).toEqual(queue);
  });

  it('drops the oldest waiting notice when the queue is full', () => {
    const queue = [notice(1, 'A'), notice(2, 'B'), notice(3, 'C')];
    expect(enqueueNotice(queue, notice(4, 'D'), 3)).toEqual([
      notice(1, 'A'),
      notice(3, 'C'),
      notice(4, 'D'),
    ]);
  });
});
