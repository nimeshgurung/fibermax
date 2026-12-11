import { describe, expect, it, vi } from 'vitest';
import { creatorChallenges } from './challenges.data';
import { getChallenges, joinChallenge, markBeanDay, resetChallenges } from './challenges.store';
import {
  canSkipBeans,
  creatorCard,
  creatorView,
  joinLine,
  nextFresh,
  stepPlan,
} from './creator/creator.utils';
import { buildWeek } from './week.utils';

vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));
vi.mock('@/shared/meals', () => ({ logMeal: vi.fn() }));

const friday = new Date(2026, 11, 11, 12);
const meal = (day: string, labels: readonly string[]) => ({
  day,
  foods: labels.map((label) => ({ label, group: 'vegetables' })),
});

function week(meals: ReturnType<typeof meal>[] = []) {
  return buildWeek({
    now: friday,
    allMeals: meals,
    fibreByDay: { '2026-12-09': 31 },
    todayPlants: [{ label: 'Carrots' }, { label: 'Blueberries' }],
    todayGrams: 13,
    goal: 30,
    week: [],
  });
}

const challenge = (id: string) => {
  const found = creatorChallenges.find((item) => item.id === id);
  if (!found) throw new Error(id);
  return found;
};

describe('the challenge week', () => {
  it('runs Monday to Sunday around today and reads the fibre for each day', () => {
    const built = week();
    expect(built.today).toBe(4);
    expect(built.label).toBe('Week 1 · 7 to 13 December');
    expect(built.days[2]?.grams).toBe(31);
  });

  it('counts pulses eaten this week and gut-friendly plants for the Bifido set', () => {
    const built = week([meal('2026-12-08', ['Lentils']), meal('2026-12-12', ['Chickpeas'])]);
    expect(built.days.map((day) => day.hasPulses)).toEqual([
      false,
      true,
      false,
      false,
      false,
      false,
      false,
    ]);
    expect(built.bifido.map((plant) => plant.name)).toContain('lentils');
  });
});

describe('creator challenges', () => {
  it('asks for the next rainbow colour you have not eaten today', () => {
    const view = creatorView(challenge('rainbow'), week(), getChallenges());
    expect(view.have).toBe(2);
    expect(view.next?.label).toMatch(/^Log /);
  });

  it('logs beans today, then offers to skip ahead once today counts', () => {
    resetChallenges();
    joinChallenge('bean');
    const before = creatorView(challenge('bean'), week(), getChallenges());
    expect(before.next?.label).toBe('Log beans today');
    expect(before.when).toBe('This week · 2 days left');
    markBeanDay(4);
    expect(canSkipBeans(week(), getChallenges())).toBe(true);
    expect(joinLine(1)).toBe('You’re in, and 1 already counts.');
  });

  it('fills the Bifido set from what you have eaten', () => {
    const view = creatorView(
      challenge('bifido'),
      week([meal('2026-12-08', ['Lentils'])]),
      getChallenges(),
    );
    expect(view.have).toBe(1);
  });

  it('shows the join card first, then progress, then the finish', () => {
    resetChallenges();
    const before = creatorCard(challenge('rainbow'), week(), getChallenges(), null);
    expect(before).toMatchObject({ joined: false, button: 'Join', foot: null, beat: 0 });
    joinChallenge('rainbow');
    const fresh = nextFresh(nextFresh(null, 'rainbow', 1), 'rainbow', 2);
    const after = creatorCard(challenge('rainbow'), week(), getChallenges(), fresh);
    expect(after.tag).toBe('2 of 6');
    expect(after.beat).toBe(2);
    expect(after.foot?.lead).toBe('4 to go');
    expect(after.button).toMatch(/^Log /);
  });

  it('plans the next step and says how far along you are', () => {
    resetChallenges();
    joinChallenge('rainbow');
    const plan = stepPlan(challenge('rainbow'), week(), getChallenges());
    expect(plan).toMatchObject({
      beanDay: null,
      index: 2,
      finish: false,
      line: '3 of 6. Keep going.',
    });
    const beans = stepPlan(challenge('bean'), week(), getChallenges());
    expect(beans).toMatchObject({ beanDay: null, index: 4 });
  });
});
