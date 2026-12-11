import { describe, expect, it } from 'vitest';
import { challengeHint, landingChallenges } from './challenges.data';

describe('the challenges section', () => {
  it('lists the four challenges the phone can open', () => {
    expect(landingChallenges.map((challenge) => challenge.id)).toEqual([
      'gut',
      'league',
      'steady',
      'creator',
    ]);
  });

  it('says which challenge is open in the phone', () => {
    expect(challengeHint(null)).toBe('Tap one to try it in the phone.');
    expect(challengeHint('steady')).toBe('Consistency Maxxing is open in the phone.');
  });
});
