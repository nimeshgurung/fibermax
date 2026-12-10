import { createContext } from 'react';
import type { NoticeRequest } from './notice.utils';

export type NoticeControls = {
  show: (notice: NoticeRequest) => void;
};

export const NoticeContext = createContext<NoticeControls | null>(null);
