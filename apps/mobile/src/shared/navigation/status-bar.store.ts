import { useSyncExternalStore } from 'react';

let overDark = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setStatusBarOverDark(next: boolean) {
  if (next === overDark) return;
  overDark = next;
  listeners.forEach((listener) => {
    listener();
  });
}

export function useStatusBarOverDark(): boolean {
  return useSyncExternalStore(subscribe, () => overDark);
}
