import { withAlpha } from '../../tokens';

export type SegmentOption<Value extends string> = {
  value: Value;
  label: string;
  detail?: string;
};

export function selectedSegmentIndex<Value extends string>(
  options: readonly SegmentOption<Value>[],
  value: Value,
): number {
  return Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
}

export function segmentWidth(trackWidth: number, count: number, inset: number): number {
  if (count <= 0) return 0;
  return Math.max(0, (trackWidth - inset * 2) / count);
}

export function segmentAccessibilityLabel({ label, detail }: SegmentOption<string>): string {
  return detail ? `${label}, ${detail}` : label;
}

export type SegmentAppearance = 'accent' | 'plain';

const PLAIN_TRACK_ALPHA = 0.07;

export function segmentLabelColors(
  selected: boolean,
  disabled: boolean,
  appearance: SegmentAppearance = 'accent',
) {
  if (disabled) return { label: 'textDisabled', detail: 'textDisabled' } as const;
  if (appearance === 'plain') {
    return { label: selected ? 'text' : 'mute', detail: 'textMuted' } as const;
  }
  return { label: selected ? 'textAccent' : 'text', detail: 'textMuted' } as const;
}

export function segmentTrackColor(
  color: { surfaceVariant: string; ink: string },
  appearance: SegmentAppearance,
): string {
  return appearance === 'plain' ? withAlpha(color.ink, PLAIN_TRACK_ALPHA) : color.surfaceVariant;
}

export function segmentHeightToken(options: readonly SegmentOption<string>[]) {
  return options.some((option) => option.detail) ? 'regular' : 'compact';
}
