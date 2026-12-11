import fc from 'fast-check';
import { describe, expect, it, vi } from 'vitest';
import { readSavedProfile } from './profile-file.client';
import { sampleProfile } from './profile.data';
import { savedProfileSchema } from './profile.schema';

const saved = vi.hoisted(() => ({ text: null as string | null }));

vi.mock('expo-file-system', () => ({
  Paths: { document: 'documents' },
  File: class {
    get exists() {
      return saved.text !== null;
    }
    textSync() {
      return saved.text ?? '';
    }
  },
}));

const fresh = { ...sampleProfile, onboarded: false };

function startFrom(text: string | null) {
  saved.text = text;
  return readSavedProfile(fresh) ?? fresh;
}

describe('profile', () => {
  it('starts from a valid profile whatever was saved on the phone', () => {
    const savedText = fc.oneof(
      fc.jsonValue().map((value) => JSON.stringify(value)),
      fc.string(),
      fc
        .record({ tweaks: fc.jsonValue(), pace: fc.jsonValue(), goalGrams: fc.jsonValue() })
        .map((value) => JSON.stringify(value)),
    );
    fc.assert(
      fc.property(savedText, (text) => {
        expect(savedProfileSchema.safeParse(startFrom(text)).success).toBe(true);
      }),
      { seed: 20261211, numRuns: 1000 },
    );
  });

  it('keeps a saved profile and fills fields an older version did not save', () => {
    const older = { ...sampleProfile, baseGrams: 9.4, pace: undefined, talksBack: undefined };
    expect(startFrom(JSON.stringify(older))).toMatchObject({
      onboarded: true,
      baseGrams: 9.4,
      pace: sampleProfile.pace,
    });
    expect(startFrom(null)).toBe(fresh);
    expect(savedProfileSchema.safeParse(sampleProfile).success).toBe(true);
  });
});
