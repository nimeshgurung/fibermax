import type { ColorRole, ColorRoles } from '../../theme';

export type ControlVariant = 'primary' | 'secondary' | 'tinted' | 'plain';

type ControlColors = {
  container: ColorRole | null;
  content: ColorRole;
};

const ENABLED: Readonly<Record<ControlVariant, ControlColors>> = {
  primary: { container: 'primaryStrong', content: 'onPrimaryStrong' },
  secondary: { container: 'surfaceVariant', content: 'text' },
  tinted: { container: 'primaryContainer', content: 'onPrimaryContainer' },
  plain: { container: null, content: 'textAccent' },
};

export const controlVariants = Object.keys(ENABLED) as readonly ControlVariant[];

export function controlColors(variant: ControlVariant, disabled: boolean): ControlColors {
  if (!disabled) return ENABLED[variant];
  return {
    container: variant === 'plain' ? null : 'surfaceVariant',
    content: 'textDisabled',
  };
}

export function fillColor(color: Pick<ColorRoles, ColorRole>, role: ColorRole | null): string {
  return role ? color[role] : 'transparent';
}
