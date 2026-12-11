import type { ChallengeId } from '../challenges.types';

export type HubItem = {
  id: ChallengeId;
  title: string;
  kind: number;
  kindLabel: string;
  pitch: string;
};

export const hubItems: readonly HubItem[] = [
  {
    id: 'gut',
    title: 'The Big Gut',
    kind: 21,
    kindLabel: 'Everyone',
    pitch: 'Every follower feeds one shared gut. Watch it fill up, and unlock things together.',
  },
  {
    id: 'league',
    title: 'Variety Maxxing',
    kind: 3,
    kindLabel: 'Friends',
    pitch: 'A weekly league with friends, ranked by different plants. Back to zero every Monday.',
  },
  {
    id: 'steady',
    title: 'Consistency Maxxing',
    kind: 7,
    kindLabel: 'Friends',
    pitch: 'Days you hit your own target this week.',
  },
  {
    id: 'creator',
    title: 'Creator challenges',
    kind: 10,
    kindLabel: '3 this week',
    pitch: 'Themed weeks from the creator: Bean week, Eat the rainbow, Fill your Bifido set.',
  },
];
