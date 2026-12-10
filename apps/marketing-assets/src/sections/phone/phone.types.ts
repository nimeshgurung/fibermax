import type { ReactNode } from 'react';

export type Slide = { src: string; alt: string };

export type Pager = { ids: readonly string[]; active: string };

export type FeedProps = { caption: string; pager?: Pager; children: ReactNode };
