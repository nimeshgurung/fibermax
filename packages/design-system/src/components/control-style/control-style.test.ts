import { describe, expect, it } from 'vitest';
import { controlColors, controlVariants, fillColor } from './control-colors.utils';

const ON_ROLE_FOR_CONTAINER: Readonly<Record<string, string>> = {
  primaryStrong: 'onPrimaryStrong',
  primaryContainer: 'onPrimaryContainer',
  surfaceVariant: 'text',
};

describe('controlColors', () => {
  it.each(controlVariants.filter((variant) => variant !== 'plain'))(
    'pairs %s content with the on-role of its container',
    (variant) => {
      const { container, content } = controlColors(variant, false);
      expect(container).not.toBeNull();
      expect(ON_ROLE_FOR_CONTAINER[container ?? '']).toBe(content);
    },
  );

  it('draws plain controls as accent text with no container', () => {
    expect(controlColors('plain', false)).toEqual({ container: null, content: 'textAccent' });
  });

  it.each(controlVariants)('dims %s to the disabled roles', (variant) => {
    const { container, content } = controlColors(variant, true);
    expect(content).toBe('textDisabled');
    expect(container).toBe(variant === 'plain' ? null : 'surfaceVariant');
  });
});

describe('fillColor', () => {
  const color = { surfaceVariant: '#EEEEEE' } as Parameters<typeof fillColor>[0];

  it('reads the role colour', () => {
    expect(fillColor(color, 'surfaceVariant')).toBe('#EEEEEE');
  });

  it('stays transparent with no container', () => {
    expect(fillColor(color, null)).toBe('transparent');
  });
});
