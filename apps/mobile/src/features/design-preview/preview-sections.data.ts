import type { PreviewSection } from './preview.types';
import { ColourPreview } from './sections/colour';
import { ControlsPreview } from './sections/controls';
import { FoundationsPreview } from './sections/foundations';
import { TypePreview } from './sections/type';
import { NavigationPreview } from './sections/navigation';
import { IconsPreview } from './sections/icons';
import { InteractionsPreview } from './sections/interactions';
import { MotionPreview } from './sections/motion';
import { SurfacesPreview } from './sections/surfaces';
import { FibrePreview } from './sections/fibre';
import { MicrobesPreview } from './sections/microbes';

export const previewSections: readonly PreviewSection[] = [
  {
    key: 'foundations',
    title: 'Foundations',
    summary: 'Spacing and corner radius scales',
    Content: FoundationsPreview,
  },
  {
    key: 'type',
    title: 'Type',
    summary: 'Text roles, numbers and text size',
    Content: TypePreview,
  },
  {
    key: 'navigation',
    title: 'Navigation',
    summary: 'Routes, presentation styles, deep links and shared elements',
    Content: NavigationPreview,
  },
  {
    key: 'icons',
    title: 'Icons',
    summary: 'Every icon at each size, weight, colour and state',
    Content: IconsPreview,
  },
  {
    key: 'interactions',
    title: 'Interactions',
    summary: 'Press feedback, haptics, long press and draggable sheets',
    Content: InteractionsPreview,
  },
  {
    key: 'motion',
    title: 'Motion',
    summary: 'Durations, easings, springs, reduced motion and the signature moments',
    Content: MotionPreview,
  },
  {
    key: 'colour',
    title: 'Colour',
    summary: 'Fibre-reactive roles, dark mode, contrast and food families',
    Content: ColourPreview,
  },
  {
    key: 'controls',
    title: 'Controls',
    summary: 'Buttons, segmented controls, switches, steppers, chips, badges and swatches',
    Content: ControlsPreview,
  },
  {
    key: 'surfaces',
    title: 'Surfaces',
    summary: 'Screen, large title, cards, sheets, settings rows, popover, confirm and notices',
    Content: SurfacesPreview,
  },
  {
    key: 'fibre',
    title: 'Fibre',
    summary: 'Max, the fibre counter, gut tube, week, meals, stickers and the tab bar',
    Content: FibrePreview,
  },
  {
    key: 'microbes',
    title: 'Microbes',
    summary:
      'Microbe glyphs, glyph tiles, food colours, marks, wave track and the tab screen pieces',
    Content: MicrobesPreview,
  },
];
