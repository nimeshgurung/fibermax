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

function badgeText(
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

const DOT_FRAME = { minWidth: DOT_SIZE, paddingHorizontal: 0, paddingVertical: 0 };

const LABEL_FRAME = {
  minWidth: undefined,
  paddingHorizontal: space.xs,
  paddingVertical: space.xxxs,
};

export function badgeAppearance({
  label,
  count,
  maxCount,
  tone = 'accent',
  ringed = false,
  accessibilityLabel,
}: BadgeOptions) {
  const text = badgeText(label, count, maxCount);
  return {
    text,
    roles: badgeTones[tone],
    spokenLabel: accessibilityLabel ?? text,
    frame: {
      ...(text === undefined ? DOT_FRAME : LABEL_FRAME),
      minHeight: DOT_SIZE,
      borderWidth: ringed ? space.xxxs : 0,
    },
  };
}
