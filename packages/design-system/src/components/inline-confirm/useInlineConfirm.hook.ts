import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useScreenReaderEnabled } from '../screen-reader';
import { confirmTimeout, nextConfirmState } from './inline-confirm.utils';
import type { InlineConfirmEvent, InlineConfirmState } from './inline-confirm.utils';

type InlineConfirmOptions = {
  prompt: string;
  doneMessage: string;
  onConfirm: () => void;
};

export function useInlineConfirm({ prompt, doneMessage, onConfirm }: InlineConfirmOptions) {
  const screenReaderEnabled = useScreenReaderEnabled();
  const [state, setState] = useState<InlineConfirmState>('idle');

  useEffect(() => {
    const wait = confirmTimeout(state, screenReaderEnabled);
    if (wait === null) return;
    const timer = setTimeout(() => {
      setState((current) => nextConfirmState(current, 'expire'));
    }, wait);
    return () => {
      clearTimeout(timer);
    };
  }, [screenReaderEnabled, state]);

  const send = (event: InlineConfirmEvent) => {
    const next = nextConfirmState(state, event);
    if (next === state) return;
    setState(next);
    if (next === 'asking') AccessibilityInfo.announceForAccessibility(prompt);
    if (next === 'done') {
      onConfirm();
      AccessibilityInfo.announceForAccessibility(doneMessage);
    }
  };

  return {
    state,
    request: () => {
      send('request');
    },
    confirm: () => {
      send('confirm');
    },
    cancel: () => {
      send('cancel');
    },
  };
}
