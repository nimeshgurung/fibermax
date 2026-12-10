import { inlineConfirmTiming } from './inline-confirm.constants';

export type InlineConfirmState = 'idle' | 'asking' | 'done';

export type InlineConfirmEvent = 'request' | 'cancel' | 'confirm' | 'expire';

export function nextConfirmState(
  state: InlineConfirmState,
  event: InlineConfirmEvent,
): InlineConfirmState {
  switch (event) {
    case 'request':
      return state === 'asking' ? 'idle' : 'asking';
    case 'confirm':
      return state === 'asking' ? 'done' : state;
    case 'cancel':
    case 'expire':
      return 'idle';
  }
}

export function confirmTimeout(
  state: InlineConfirmState,
  screenReaderEnabled: boolean,
): number | null {
  if (state === 'done') return inlineConfirmTiming.doneVisible;
  if (state === 'asking' && !screenReaderEnabled) return inlineConfirmTiming.askingWindow;
  return null;
}
