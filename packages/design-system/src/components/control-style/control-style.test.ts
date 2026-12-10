import { describe, expect, it } from 'vitest';
import { controlColors, controlVariants, fillColor } from './control-colors.utils';
import { controlShadow } from './control-shadow.utils';

const ON_ROLE_FOR_CONTAINER: Readonly<Record<string, string>> = {
  primaryStrong: 'onPrimaryStrong',
  primaryContainer: 'onPrimaryContainer',
  surfaceVariant: 'text',
};

const lightTheme = {
  scheme: 'light',
  color: { ink: '#162122', deep: '#1D8A99' },
} as const;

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

describe('controlShadow', () => {
  it('tints light shadows with the elevation tint colour', () => {
    expect(controlShadow('low', lightTheme)).toBe('0px 1px 3px #16212212');
    expect(controlShadow('floating', lightTheme)).toBe('0px 6px 16px #1D8A9929');
  });

  it('uses black in dark mode so shadows never glow', () => {
    expect(controlShadow('floating', { ...lightTheme, scheme: 'dark' })).toBe(
      '0px 6px 16px #00000029',
    );
  });

  it('draws nothing for a flat control', () => {
    expect(controlShadow('flat', lightTheme)).toBeUndefined();
  });
});
