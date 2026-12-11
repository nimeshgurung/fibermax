import { useSyncExternalStore } from 'react';

export type LaunchFrame = { x: number; y: number; width: number; height: number };

type Measurable = {
  measureInWindow: (report: (x: number, y: number, width: number, height: number) => void) => void;
};

let launched = false;
let landing: Measurable | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function finishLaunch() {
  if (launched) return;
  launched = true;
  listeners.forEach((listener) => {
    listener();
  });
}

export function useLaunched(): boolean {
  return useSyncExternalStore(subscribe, () => launched);
}

export function markLaunchLanding(view: Measurable | null) {
  landing = view;
}

export function measureLaunchLanding(): Promise<LaunchFrame | null> {
  const target = landing;
  if (!target) return Promise.resolve(null);
  return new Promise((resolve) => {
    target.measureInWindow((x, y, width, height) => {
      resolve(width > 0 ? { x, y, width, height } : null);
    });
  });
}
