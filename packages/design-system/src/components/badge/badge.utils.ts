import type { ColorRole } from '../../theme';
import { space } from '../../tokens';

export type BadgeTone = 'accent' | 'tinted' | 'neutral' | 'success' | 'warning' | 'danger';

type ToneRoles = {
  container: ColorRole;
  content: ColorRole;
};

export const badgeTones: Readonly<Record<BadgeTone, ToneRoles>> = {
  accent: { container: 'primaryStrong', content: 'onPrimaryStrong' },
  tinted: { container: 'primaryContainer', content: 'onPrimaryContainer' },
  neutral: { container: 'surfaceVariant', content: 'textMuted' },
  success: { container: 'success', content: 'onSuccess' },
  warning: { container: 'warning', content: 'onWarning' },
  danger: { container: 'danger', content: 'onDanger' },
};

const DEFAULT_MAX_COUNT = 99;

export function badgeText(
  label: string | undefined,
  count: number | undefined,
  maxCount: number = DEFAULT_MAX_COUNT,
): string | undefined {
  if (label !== undefined) return label;
  if (count === undefined) return undefined;
  return count > maxCount ? `${maxCount}+` : String(Math.max(0, count));
}

type BadgeOptions = {
  label?: string;
  count?: number;
  maxCount?: number;
  tone?: BadgeTone;
  ringed?: boolean;
  accessibilityLabel?: string;
};

const DOT_SIZE = space.sm;

export function badgeAppearance({
  label,
  count,
  maxCount,
  tone = 'accent',
  ringed = false,
  accessibilityLabel,
}: BadgeOptions) {
  const text = badgeText(label, count, maxCount);
  const dot = text === undefined;
  return {
    text,
    roles: badgeTones[tone],
    spokenLabel: accessibilityLabel ?? text,
    frame: {
      minWidth: dot ? DOT_SIZE : undefined,
      minHeight: DOT_SIZE,
      paddingHorizontal: dot ? 0 : space.xs,
      paddingVertical: dot ? 0 : space.xxxs,
      borderWidth: ringed ? space.xxxs : 0,
    },
  };
}
