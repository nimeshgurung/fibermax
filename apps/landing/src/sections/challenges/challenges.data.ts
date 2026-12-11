export type LandingChallenge = {
  id: 'gut' | 'league' | 'steady' | 'creator';
  name: string;
  line: string;
  tag: string;
  picture: string;
};

export const landingChallenges: readonly LandingChallenge[] = [
  {
    id: 'gut',
    name: 'The Big Gut',
    line: 'Every follower feeds one shared gut. Unlock things together.',
    tag: 'Everyone',
    picture: '/mascot/joy.webp',
  },
  {
    id: 'league',
    name: 'Variety Maxxing',
    line: 'A weekly league with friends, ranked by different plants.',
    tag: 'Friends',
    picture: '/foods/raspberries.webp',
  },
  {
    id: 'steady',
    name: 'Consistency Maxxing',
    line: 'Hit your own fibre target on as many days as you can.',
    tag: 'Just you',
    picture: '/foods/oats.webp',
  },
  {
    id: 'creator',
    name: 'Creator challenges',
    line: 'Bean week, Eat the rainbow, Fill your Bifido set.',
    tag: 'Themed',
    picture: '/foods/chickpeas.webp',
  },
];

export function challengeHint(open: LandingChallenge['id'] | null) {
  const found = landingChallenges.find((challenge) => challenge.id === open);
  return found ? `${found.name} is open in the phone.` : 'Tap one to try it in the phone.';
}
