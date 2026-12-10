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

export function segmentLabelColors(selected: boolean, disabled: boolean) {
  if (disabled) return { label: 'textDisabled', detail: 'textDisabled' } as const;
  return { label: selected ? 'textAccent' : 'text', detail: 'textMuted' } as const;
}

export function segmentHeightToken(options: readonly SegmentOption<string>[]) {
  return options.some((option) => option.detail) ? 'regular' : 'compact';
}
