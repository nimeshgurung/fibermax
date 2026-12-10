import type { ColorRole } from '../../theme';
import { iconSize, space } from '../../tokens';

export type SettingsRowVariant = 'navigation' | 'value' | 'toggle' | 'destructive';

export type SettingsRowTraits = {
  pressable: boolean;
  chevron: boolean;
  groupsChildren: boolean;
  titleColor: ColorRole;
  iconTile: ColorRole;
  iconColor: ColorRole;
};

export const settingsRowGeometry = {
  inset: space.lg,
  gap: space.md,
  iconTile: iconSize.xl,
} as const;

export function settingsRowTraits(
  variant: SettingsRowVariant,
  hasPressHandler: boolean,
): SettingsRowTraits {
  const destructive = variant === 'destructive';
  return {
    pressable: hasPressHandler && variant !== 'toggle',
    chevron: variant === 'navigation',
    groupsChildren: variant !== 'toggle',
    titleColor: destructive ? 'danger' : 'text',
    iconTile: destructive ? 'danger' : 'primaryStrong',
    iconColor: destructive ? 'onDanger' : 'onPrimaryStrong',
  };
}

export function separatorInset(hasIcon: boolean): number {
  const { inset, gap, iconTile } = settingsRowGeometry;
  return hasIcon ? inset + iconTile + gap : inset;
}

export function settingsRowLabel(parts: readonly (string | undefined)[]): string {
  return parts.filter((part): part is string => Boolean(part)).join(', ');
}
