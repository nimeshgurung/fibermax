import { use } from 'react';
import { NoticeContext } from './notice.context';
import type { NoticeControls } from './notice.context';

export function useNotice(): NoticeControls {
  const controls = use(NoticeContext);
  if (!controls) throw new Error('useNotice needs a NoticeProvider above it.');
  return controls;
}
