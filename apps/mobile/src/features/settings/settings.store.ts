import type { Tweak } from '@fibermax/api-contract';
import { useSyncExternalStore } from 'react';

type JumpSnapshot = { baseGrams: number; tweaks: readonly Tweak[] };

let snapshot: JumpSnapshot | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setJumpSnapshot(next: JumpSnapshot | null) {
  snapshot = next;
  listeners.forEach((listener) => {
    listener();
  });
}

export function useJumpSnapshot(): JumpSnapshot | null {
  return useSyncExternalStore(subscribe, () => snapshot);
}
