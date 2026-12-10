import type { Href } from 'expo-router';

export type NavigationAction = { label: string; before?: () => void } & (
  { href: Href; mode?: 'push' | 'replace' | 'dismissTo' } | { mode: 'back' }
);
