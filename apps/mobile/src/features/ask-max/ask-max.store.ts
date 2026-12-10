import { useSyncExternalStore } from 'react';

type AskState = {
  asked: Readonly<Record<string, number>>;
  declined: readonly string[];
  active: readonly string[];
  days: Readonly<Record<string, number>>;
};

let current: AskState = { asked: {}, declined: [], active: ['pear'], days: { pear: 2 } };
const watchers: (() => void)[] = [];

function watch(watcher: () => void) {
  watchers.push(watcher);
  return () => {
    watchers.splice(watchers.indexOf(watcher), 1);
  };
}

function publish(change: Partial<AskState>) {
  current = { ...current, ...change };
  for (const watcher of [...watchers]) watcher();
}

export function nextAsk(tab: string): number {
  const count = current.asked[tab] ?? 0;
  publish({ asked: { ...current.asked, [tab]: count + 1 } });
  return count;
}

export function markActive(id: string, replaced?: string) {
  const kept = current.active.filter((entry) => entry !== replaced);
  publish({
    active: [...kept, id],
    declined: replaced ? [...current.declined, replaced] : current.declined,
  });
}

export function useAskState(): AskState {
  return useSyncExternalStore(watch, () => current);
}
