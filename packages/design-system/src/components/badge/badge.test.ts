import { describe, expect, it } from 'vitest';
import { badgeAppearance, badgeText, badgeTones } from './badge.utils';

describe('badgeText', () => {
  it('prefers a label', () => {
    expect(badgeText('New', 4)).toBe('New');
  });

  it('caps a count at the maximum', () => {
    expect(badgeText(undefined, 3)).toBe('3');
    expect(badgeText(undefined, 120)).toBe('99+');
    expect(badgeText(undefined, 12, 9)).toBe('9+');
  });

  it('never shows a negative count', () => {
    expect(badgeText(undefined, -2)).toBe('0');
  });

  it('draws a plain dot when there is nothing to say', () => {
    expect(badgeText(undefined, undefined)).toBeUndefined();
  });
});

describe('badgeTones', () => {
  it('pairs each container with its own on-role', () => {
    for (const { container, content } of Object.values(badgeTones)) {
      if (container === 'surfaceVariant') continue;
      expect(content.toLowerCase()).toContain(container.replace('Strong', '').toLowerCase());
    }
  });
});

describe('badgeAppearance', () => {
  it('draws an unlabelled badge as a small dot', () => {
    const look = badgeAppearance({ accessibilityLabel: 'Unread' });
    expect(look.text).toBeUndefined();
    expect(look.spokenLabel).toBe('Unread');
    expect(look.frame).toMatchObject({ minWidth: 8, minHeight: 8, paddingHorizontal: 0 });
  });

  it('pads a label and rings it on request', () => {
    const look = badgeAppearance({ label: 'New', ringed: true });
    expect(look.spokenLabel).toBe('New');
    expect(look.roles.container).toBe('primaryStrong');
    expect(look.frame).toMatchObject({ paddingHorizontal: 6, borderWidth: 2 });
    expect(look.frame.minWidth).toBeUndefined();
  });
});
