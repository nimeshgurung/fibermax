import type { ColorSchemePreference, SegmentOption } from '@fibermax/design-system';

export const schemeOptions: readonly SegmentOption<ColorSchemePreference>[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export const paceOptions: readonly SegmentOption<'1' | '2' | '3'>[] = [
  { value: '1', label: 'Gentle', detail: '1 a week' },
  { value: '2', label: 'Steady', detail: '2 a week' },
  { value: '3', label: 'Keen', detail: '3 a week' },
];

export const goalRange = { min: 20, max: 40, usual: 30 } as const;
