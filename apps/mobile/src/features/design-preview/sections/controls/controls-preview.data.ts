import type {
  BadgeTone,
  ButtonProps,
  ColorSchemePreference,
  ControlHeightToken,
  IconName,
  SegmentOption,
} from '@fibermax/design-system';

type ButtonVariant = NonNullable<ButtonProps['variant']>;

export const buttonVariants: readonly { variant: ButtonVariant; label: string }[] = [
  { variant: 'primary', label: 'Primary' },
  { variant: 'secondary', label: 'Secondary' },
  { variant: 'tinted', label: 'Tinted' },
  { variant: 'plain', label: 'Plain' },
];

export const controlSizes: readonly { size: ControlHeightToken; label: string }[] = [
  { size: 'compact', label: 'Compact' },
  { size: 'regular', label: 'Regular' },
  { size: 'large', label: 'Large' },
];

export const schemeOptions: readonly SegmentOption<ColorSchemePreference>[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

export const planOptions: readonly SegmentOption<'progress' | 'week'>[] = [
  { value: 'progress', label: 'Progress' },
  { value: 'week', label: 'Week' },
];

export const paceOptions: readonly SegmentOption<'gentle' | 'steady' | 'keen'>[] = [
  { value: 'gentle', label: 'Gentle', detail: '1 a week' },
  { value: 'steady', label: 'Steady', detail: '2 a week' },
  { value: 'keen', label: 'Keen', detail: '3 a week' },
];

export const goalChips: readonly { label: string; icon?: IconName }[] = [
  { label: 'More plants', icon: 'sprout' },
  { label: 'Steady energy', icon: 'sunrise' },
  { label: 'Better digestion' },
  { label: 'Hit 30 g', icon: 'target' },
];

export const sampleFoods: readonly { label: string; grams: number }[] = [
  { label: 'Oats', grams: 4 },
  { label: 'Lentils', grams: 8 },
  { label: 'Berries', grams: 3 },
  { label: 'Chia', grams: 5 },
  { label: 'Pear', grams: 6 },
  { label: 'Kale', grams: 2 },
  { label: 'Almonds', grams: 4 },
  { label: 'Rye', grams: 3 },
];

export const badgeToneSamples: readonly BadgeTone[] = [
  'accent',
  'tinted',
  'neutral',
  'success',
  'warning',
  'danger',
];

export const samplePills: readonly { label: string; icon?: IconName; tone: BadgeTone }[] = [
  { label: 'Next: 30 plants', icon: 'flag', tone: 'accent' },
  { label: 'Goal met', icon: 'star', tone: 'success' },
  { label: 'Habit', tone: 'neutral' },
  { label: '+4 g', icon: 'sprout', tone: 'tinted' },
  { label: 'Low today', tone: 'warning' },
  { label: 'Missed', tone: 'danger' },
];
