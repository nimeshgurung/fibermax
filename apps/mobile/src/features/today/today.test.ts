import { describe, expect, it } from 'vitest';
import {
  greeting,
  mealLine,
  mealName,
  mealReaction,
  pastDayLine,
  pokeLine,
  pokeReaction,
  sceneLook,
  shownPose,
} from './today.utils';

const food = (label: string, grams = 1) => ({ label, grams, group: 'fruit' as const, emoji: '' });

describe('what Max says', () => {
  it('greets by how much fibre the day has had', () => {
    expect(greeting(1, 30)).toBe('I’m running on toast.');
    expect(greeting(12, 30)).toBe('Better. Keep it coming.');
    expect(greeting(20, 30)).toBe('Now we’re talking.');
    expect(greeting(30, 30)).toBe('I feel amazing.');
  });

  it('reacts to a meal by its size, the goal and new plants', () => {
    expect(mealLine({ mealGrams: 1, dayGrams: 2, goal: 30, newPlants: 0 })).toBe(
      'Barely a nibble.',
    );
    expect(mealLine({ mealGrams: 6, dayGrams: 31, goal: 30, newPlants: 2 })).toBe('Full house!');
    expect(mealLine({ mealGrams: 6, dayGrams: 12, goal: 30, newPlants: 3 })).toBe(
      'Mmm. 3 new crowds moved in.',
    );
    expect(mealLine({ mealGrams: 6, dayGrams: 12, goal: 30, newPlants: 1 })).toBe(
      'Mmm. A new crowd moved in.',
    );
    expect(mealLine({ mealGrams: 6, dayGrams: 12, goal: 30, newPlants: 0 })).toBe(
      'That hit the spot!',
    );
  });

  it('remembers past days and takes turns with poke lines', () => {
    expect(pastDayLine('Monday', 22)).toBe('Monday was a good day.');
    expect(pastDayLine('Tuesday', 9)).toBe('Tuesday was thin.');
    expect(pokeLine(true, 0)).toBe('Poking is not feeding.');
    expect(pokeLine(false, 4)).toBe('Again!');
  });
});

describe('how Max looks and what meals are called', () => {
  it('looks tired on an empty day and follows a pose he is given', () => {
    expect(shownPose(null, 2, 30)).toBe('tired');
    expect(shownPose(null, 12, 30)).toBe('idle');
    expect(shownPose('listen', 2, 30)).toBe('open');
    expect(shownPose('chew', 2, 30)).toBe('idle');
    expect(shownPose('joy', 2, 30)).toBe('joy');
  });

  it('names a meal from its foods', () => {
    expect(mealName([food('Oats')])).toBe('Oats');
    expect(mealName([food('Oats'), food('Raspberries'), food('Flaxseed')])).toBe(
      'Oats, raspberries and flaxseed',
    );
  });
});

describe('how Max reacts', () => {
  it('cheers and hops twice for a real meal, and counts only plants new today', () => {
    const day = { grams: 4, goal: 30, plants: [food('Oats')] };
    const cheer = mealReaction([food('Oats', 4), food('Pear', 5)], day);
    expect(cheer.pose).toBe('joy');
    expect(cheer.line).toBe('Mmm. A new crowd moved in.');
    expect(cheer.move.hops).toHaveLength(2);
  });

  it('sulks without hopping when the meal is a nibble', () => {
    const sulk = mealReaction([food('Crisps', 1)], { grams: 4, goal: 30, plants: [] });
    expect(sulk.pose).toBe('tired');
    expect(sulk.line).toBe('Barely a nibble.');
    expect(sulk.move.hops).toHaveLength(0);
  });

  it('only hops at a poke when he is happy', () => {
    expect(pokeReaction(true, 0).move.hops).toHaveLength(0);
    expect(pokeReaction(false, 0).move.hops).toHaveLength(1);
  });

  it('dims the gut and hides his line while he listens', () => {
    const listening = sceneLook('listen', 'listen', false);
    expect(listening).toMatchObject({ busy: true, dimmed: true, lineVisible: false });
    expect(sceneLook('eat', 'joy', true)).toMatchObject({ dimmed: false, lineVisible: true });
  });
});
