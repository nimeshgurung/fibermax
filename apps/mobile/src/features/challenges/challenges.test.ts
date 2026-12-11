import { describe, expect, it, vi } from 'vitest';
import { gutStartTotal, leagueStart } from './challenges.data';
import {
  addToGut,
  getChallenges,
  joinChallenge,
  markBeanDay,
  resetChallenges,
  skipBeanWeek,
} from './challenges.store';
import {
  daysLeftLabel,
  friendDays,
  leagueAfterPlant,
  leagueGreeting,
  milestoneView,
  nth,
  rankPeople,
  sortDaysRows,
  thousands,
} from './challenges.utils';

vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));
vi.mock('@/shared/meals', () => ({ logMeal: vi.fn() }));

const FRIDAY = 4;

describe('the friends league', () => {
  it('ranks friends by plants and puts you first on a tie', () => {
    const people = rankPeople({ Ana: 3, Jo: 10 }, 10, false);
    expect(people.map((person) => [person.name, person.rank])).toEqual([
      ['You', 1],
      ['Jo', 1],
      ['Ana', 3],
    ]);
  });

  it('starts everyone at zero in the Monday preview', () => {
    const people = rankPeople(leagueStart, 14, true);
    expect(people.every((person) => person.count === 0)).toBe(true);
    expect(leagueGreeting(people, true)).toBe('Fresh week. Everyone starts at zero, me included.');
  });

  it('cheers when you pass someone and counts what it takes to pass the next', () => {
    const before = rankPeople({ Ana: 11, Jo: 5 }, 10, false);
    expect(leagueGreeting(before, false)).toBe('Every plant counts. Two more and you pass Ana.');
    const after = rankPeople({ Ana: 12, Jo: 10 }, 11, false);
    expect(leagueAfterPlant(['Jo'], after)).toEqual({ text: 'Passed Jo! 2nd now.', joy: true });
  });
});

describe('consistency days', () => {
  it('leaves days after today blank and sorts friends by days hit', () => {
    const rows = sortDaysRows(friendDays(FRIDAY));
    expect(rows[0]?.days.slice(FRIDAY + 1)).toEqual([null, null]);
    const hits = rows.map((row) => row.days.filter((day) => day === 1).length);
    expect(hits).toEqual([...hits].sort((a, b) => b - a));
    expect(daysLeftLabel(FRIDAY)).toBe('2 days left');
  });
});

describe('the big gut', () => {
  it('shows the next milestone and how far there is to go', () => {
    const view = milestoneView(gutStartTotal);
    expect(view.done).toBe('Live Q&A');
    expect(view.next).toBe('Recipe drop');
    expect(view.toGo).toBe(2000000 - gutStartTotal);
    expect(thousands(view.toGo)).toBe('32');
  });

  it('moves to the next unlock once the crowd passes a milestone', () => {
    resetChallenges();
    addToGut(40);
    expect(milestoneView(getChallenges().gutTotal).next).toBe('Max’s new look');
  });
});

describe('creator challenges', () => {
  it('remembers joins and bean days, and skipping fills in Thursday', () => {
    resetChallenges();
    joinChallenge('bean');
    markBeanDay(0);
    skipBeanWeek();
    const state = getChallenges();
    expect(state.joined.bean).toBe(true);
    expect(state.beanExtra.filter(Boolean)).toHaveLength(2);
    expect(nth(2)).toBe('2nd');
  });
});
