import { useSyncExternalStore } from 'react';
import { sampleProfile } from './profile.data';
import type { Profile } from './profile.types';

let current: Profile = { ...sampleProfile, onboarded: false };
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updateProfile(change: Partial<Profile>) {
  current = { ...current, ...change };
  listeners.forEach((listener) => {
    listener();
  });
}

export function resetProfile() {
  updateProfile({ ...sampleProfile, onboarded: false });
}

export function useProfile(): Profile {
  return useSyncExternalStore(subscribe, () => current);
}
