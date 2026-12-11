import { timingConfig } from '@fibermax/design-system';
import { useSyncExternalStore } from 'react';
import { makeMutable, withTiming } from 'react-native-reanimated';

const BAR_SLIDE = 500;
const BAR_FADE = 300;
const PILL_FADE = 250;

let hidden = false;
const listeners = new Set<() => void>();

export const tabChrome = {
  slide: makeMutable(0),
  fade: makeMutable(1),
  pill: makeMutable(1),
  mini: makeMutable(0),
};

export function setAskPillMini(next: boolean) {
  'worklet';
  const target = next ? 1 : 0;
  if (tabChrome.mini.get() !== target) tabChrome.mini.set(target);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setTabChromeHidden(next: boolean) {
  if (next === hidden) return;
  hidden = next;
  requestAnimationFrame(() => {
    tabChrome.slide.set(withTiming(next ? 1 : 0, timingConfig(BAR_SLIDE, { easing: 'sheet' })));
    tabChrome.fade.set(withTiming(next ? 0 : 1, timingConfig(BAR_FADE, { easing: 'cssEase' })));
    tabChrome.pill.set(withTiming(next ? 0 : 1, timingConfig(PILL_FADE, { easing: 'cssEase' })));
  });
  listeners.forEach((listener) => {
    listener();
  });
}

export function useTabChromeHidden(): boolean {
  return useSyncExternalStore(subscribe, () => hidden);
}
