import { File, Paths } from 'expo-file-system';
import { savedProfileSchema } from './profile.schema';
import type { Profile } from './profile.types';

const PROFILE_FILE = 'profile.json';

function profileFile(): File {
  return new File(Paths.document, PROFILE_FILE);
}

export function readSavedProfile(fallback: Profile): Profile | null {
  try {
    const file = profileFile();
    if (!file.exists) return null;
    const saved: unknown = JSON.parse(file.textSync());
    if (typeof saved !== 'object' || saved === null || Array.isArray(saved)) return null;
    const parsed = savedProfileSchema.safeParse({ ...fallback, ...saved });
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function saveProfile(profile: Profile) {
  try {
    profileFile().writeSync(JSON.stringify(profile));
  } catch {
    return;
  }
}
