import { File, Paths } from 'expo-file-system';
import type { Profile } from './profile.types';

const PROFILE_FILE = 'profile.json';

function profileFile(): File {
  return new File(Paths.document, PROFILE_FILE);
}

export function readSavedProfile(): Profile | null {
  try {
    const file = profileFile();
    return file.exists ? (JSON.parse(file.textSync()) as Profile) : null;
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
