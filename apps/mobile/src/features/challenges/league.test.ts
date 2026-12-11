import { describe, expect, it, vi } from 'vitest';
import {
  getChallenges,
  joinChallenge,
  resetChallenges,
  setLeaguePreview,
} from './challenges.store';
import { popsOn, rankPeople } from './challenges.utils';
import { leaguePage, leagueRows, rowView } from './league/league.utils';

vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));
vi.mock('@/shared/meals', () => ({ logMeal: vi.fn() }));

const people = rankPeople({ Ana: 12, Jo: 9, Kai: 4 }, 10, false);

describe('the league table', () => {
  it('gives friends their own beads and draws a line only between friends', () => {
    const rows = leagueRows(people, [3, 7], 2);
    const ana = rows.find((row) => row.person.name === 'Ana');
    expect(ana?.kinds).toHaveLength(12);
    expect(new Set(ana?.kinds).size).toBe(12);
    expect(rows.map((row) => row.divider)).toEqual([false, false, false, true]);
    const me = rows.find((row) => row.person.me);
    expect(me).toMatchObject({ kinds: [3, 7], fresh: 2 });
  });

  it('sparks the bead you just added and bumps your count', () => {
    const me = leagueRows(people, [3, 7], 2).find((row) => row.person.me);
    if (!me) throw new Error('no row for you');
    const view = rowView(me, 300);
    expect(view.spark).toEqual({ id: 2, x: 15, kind: 7 });
    expect(view.label).toBe('2nd: You, 10 plants');
    expect(view.bumpOn).toBe(2);
  });

  it('switches to next week in the Monday preview', () => {
    resetChallenges();
    joinChallenge('league');
    expect(leaguePage(getChallenges(), { weekNumber: 1, today: 4 }, people)).toEqual({
      lastWeek: null,
      tag: '2 days left',
      plants: true,
    });
    setLeaguePreview(true);
    expect(leaguePage(getChallenges(), { weekNumber: 1, today: 4 }, people)).toEqual({
      lastWeek: 2,
      tag: 'Week 2 starts',
      plants: false,
    });
  });

  it('pops on a new beat but not the first one', () => {
    expect(popsOn(0, true)).toBe(false);
    expect(popsOn(0, false)).toBe(true);
    expect(popsOn(null, false)).toBe(false);
    expect(popsOn('me', true)).toBe(true);
  });
});
