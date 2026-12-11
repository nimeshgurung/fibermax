import { useSyncExternalStore } from 'react';
import { readSavedProfile, saveProfile } from './profile-file.client';
import { sampleProfile } from './profile.data';
import type { Profile } from './profile.types';

const freshProfile: Profile = { ...sampleProfile, onboarded: false };
let current: Profile = readSavedProfile(freshProfile) ?? freshProfile;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function updateProfile(change: Partial<Profile>) {
  current = { ...current, ...change };
  saveProfile(current);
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
