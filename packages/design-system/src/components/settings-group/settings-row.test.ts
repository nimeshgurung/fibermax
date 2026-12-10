import { describe, expect, it } from 'vitest';
import { iconSize, space } from '../../tokens';
import { separatorInset, settingsRowLabel, settingsRowTraits } from './settings-row.utils';

describe('settingsRowTraits', () => {
  it('gives navigation rows a chevron and a press target', () => {
    expect(settingsRowTraits('navigation', true)).toMatchObject({
      pressable: true,
      chevron: true,
      titleColor: 'text',
    });
  });

  it('keeps value rows static unless they get a handler', () => {
    expect(settingsRowTraits('value', false).pressable).toBe(false);
    expect(settingsRowTraits('value', true).pressable).toBe(true);
    expect(settingsRowTraits('value', true).chevron).toBe(false);
  });

  it('lets the toggle in a toggle row take the press and the focus', () => {
    expect(settingsRowTraits('toggle', true)).toMatchObject({
      pressable: false,
      groupsChildren: false,
    });
  });

  it('paints destructive rows in the danger roles', () => {
    expect(settingsRowTraits('destructive', true)).toMatchObject({
      titleColor: 'danger',
      iconTile: 'danger',
      iconColor: 'onDanger',
      chevron: false,
    });
  });
});

describe('separatorInset', () => {
  it('lines the separator up with the row text', () => {
    expect(separatorInset(false)).toBe(space.lg);
    expect(separatorInset(true)).toBe(space.lg + iconSize.xl + space.md);
  });
});

describe('settingsRowLabel', () => {
  it('reads the visible parts in order and skips the missing ones', () => {
    expect(settingsRowLabel(['Daily goal', undefined, '30 g'])).toBe('Daily goal, 30 g');
    expect(settingsRowLabel(['Theme'])).toBe('Theme');
  });
});
