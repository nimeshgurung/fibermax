import type { Href } from 'expo-router';

export type NavigationAction =
  | { label: string; href: Href; mode?: 'push' | 'replace' | 'dismissTo' }
  | { label: string; mode: 'back' };
