import { describe, expect, it } from 'vitest';
import { actionButtonAppearance, actionColors, inlineButtonAppearance } from './button.utils';

describe('actionColors', () => {
  it('lifts a plain action onto a raised disc with accent content', () => {
    expect(actionColors('plain', false)).toEqual({
      container: 'surfaceRaised',
      content: 'textAccent',
    });
  });

  it('keeps the filled roles for the other variants', () => {
    expect(actionColors('primary', false)).toEqual({
      container: 'primaryStrong',
      content: 'onPrimaryStrong',
    });
    expect(actionColors('tinted', false).container).toBe('primaryContainer');
  });

  it('dims every disabled action the same way', () => {
    expect(actionColors('plain', true)).toEqual({ container: null, content: 'textDisabled' });
    expect(actionColors('primary', true)).toEqual({
      container: 'surfaceVariant',
      content: 'textDisabled',
    });
  });
});

describe('inlineButtonAppearance', () => {
  it('defaults to a regular primary button that hugs its label', () => {
    const look = inlineButtonAppearance({});
    expect(look.variant).toBe('primary');
    expect(look.size).toBe('regular');
    expect(look.alignSelf).toBe('flex-start');
    expect(look.inactive).toBe(false);
    expect(look.metrics.label).toBe('headline');
  });

  it('keeps its colour but hides the label while loading', () => {
    const look = inlineButtonAppearance({ loading: true });
    expect(look.inactive).toBe(true);
    expect(look.busy).toBe(true);
    expect(look.labelOpacity).toBe(0);
    expect(look.tone.container).toBe('primaryStrong');
  });

  it('stretches when full width and dims when disabled', () => {
    const look = inlineButtonAppearance({ fullWidth: true, disabled: true, size: 'compact' });
    expect(look.alignSelf).toBe('stretch');
    expect(look.tone.content).toBe('textDisabled');
    expect(look.metrics.icon).toBe('sm');
  });
});

describe('actionButtonAppearance', () => {
  it('floats an enabled action', () => {
    const look = actionButtonAppearance({});
    expect(look.elevation).toBe('floating');
    expect(look.caption).toBe('text');
  });

  it('flattens and dims a past-day action', () => {
    const look = actionButtonAppearance({ disabled: true });
    expect(look.elevation).toBe('flat');
    expect(look.caption).toBe('textDisabled');
    expect(look.inactive).toBe(true);
  });
});
