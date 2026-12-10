import type { PreviewSection } from './preview.types';
import { FoundationsPreview } from './sections/foundations';

export const previewSections: readonly PreviewSection[] = [
  {
    key: 'foundations',
    title: 'Foundations',
    summary: 'Spacing and corner radius scales',
    Content: FoundationsPreview,
  },
];
