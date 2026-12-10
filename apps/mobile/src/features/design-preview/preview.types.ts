import type { ComponentType } from 'react';

export type PreviewSection = {
  key: string;
  title: string;
  summary: string;
  Content: ComponentType;
};
