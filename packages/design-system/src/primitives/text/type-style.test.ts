import { describe, expect, it } from 'vitest';
import { resolveTypeStyle } from './type-style.utils';

const plain = { emphasized: false, tabularNumbers: false };

describe('resolveTypeStyle', () => {
  it('hands scaling to the system when nothing simulates a text size', () => {
    const body = resolveTypeStyle('body', plain, null);
    expect(body.allowFontScaling).toBe(true);
    expect(body.maxFontSizeMultiplier).toBe(3.11);
    expect(body.style).toMatchObject({
      fontSize: 17,
      lineHeight: 22,
      fontFamily: 'Figtree_600SemiBold',
    });
    expect(body.style.fontVariant).toBeUndefined();
  });

  it('applies a simulated text size itself and switches system scaling off', () => {
    const title = resolveTypeStyle('largeTitle', plain, 3.571);
    expect(title.allowFontScaling).toBe(false);
    expect(title.style.fontSize).toBe(60);
    expect(title.heading).toBe(true);
  });

  it('uses the emphasized weight and tabular figures when asked', () => {
    const caption = resolveTypeStyle('caption1', { emphasized: true, tabularNumbers: true }, null);
    expect(caption.style.fontFamily).toBe('Figtree_800ExtraBold');
    expect(caption.style.fontVariant).toEqual(['tabular-nums']);
  });

  it('always sets numerals in tabular figures', () => {
    expect(resolveTypeStyle('display', plain, null).style.fontVariant).toEqual(['tabular-nums']);
  });
});
