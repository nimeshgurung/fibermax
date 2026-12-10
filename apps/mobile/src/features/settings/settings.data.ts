import type { PaletteName } from '@fibermax/design-system';
import type { Choice } from './ChoiceTrack.component';

export const paceChoices: readonly Choice<'1' | '2' | '3'>[] = [
  { value: '1', label: 'Gentle', detail: '1 a week' },
  { value: '2', label: 'Steady', detail: '2 a week' },
  { value: '3', label: 'Keen', detail: '3 a week' },
];

export const paletteOrder: readonly PaletteName[] = [
  'tidePool',
  'thirtyPlants',
  'calmBlue',
  'goldenFerment',
  'berryViolet',
  'coral',
];
