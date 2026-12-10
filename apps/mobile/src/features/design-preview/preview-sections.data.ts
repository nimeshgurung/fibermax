import type { PreviewSection } from './preview.types';
import { FoundationsPreview } from './sections/foundations';
import { TypePreview } from './sections/type';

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
];
