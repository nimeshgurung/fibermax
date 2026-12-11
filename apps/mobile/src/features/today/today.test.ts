import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { monthGrid, sameDay } from './today-calendar.utils';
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
  }, 60_000);
});

const runs = { seed: 20261211, numRuns: 300 };
const zones = ['Europe/London', 'America/Sao_Paulo', 'Australia/Lord_Howe', 'America/Havana'];

function inZones(check: () => void) {
  const env: Record<string, string | undefined> = process.env;
  const before = env.TZ;
  try {
    for (const zone of zones) {
      env.TZ = zone;
      check();
    }
  } finally {
    if (before === undefined) delete env.TZ;
    else env.TZ = before;
  }
}

describe('the calendar and meals on any day', () => {
  it('always shows today in the month grid, on the week row, in any time zone', () => {
    const anyDay = fc.date({
      min: new Date(2012, 0, 1),
      max: new Date(2099, 11, 31),
      noInvalidDate: true,
    });
    inZones(() => {
      fc.assert(
        fc.property(anyDay, (today) => {
          const { rows, weekRow } = monthGrid(today);
          const cells = rows.flat();
          expect(cells.filter((cell) => sameDay(cell.date, today))).toHaveLength(1);
          expect(rows[weekRow]?.some((cell) => sameDay(cell.date, today))).toBe(true);
          const keys = new Set(cells.map((cell) => cell.date.toDateString()));
          expect(keys.size).toBe(cells.length);
          const month = cells.filter((cell) => !cell.outside);
          const last = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
          expect(month).toHaveLength(last);
        }),
        runs,
      );
    });
  }, 60_000);

  it('counts a plant as new only once, whatever its case', () => {
    const label = fc.constantFrom('Pear', 'pear', 'PEAR', ' Pear', 'Oats');
    fc.assert(
      fc.property(
        fc.array(label, { maxLength: 6 }),
        fc.array(label, { maxLength: 6 }),
        (had, ate) => {
          const key = (text: string) => text.trim().toLowerCase();
          const known = new Set(had.map(key));
          const fresh = new Set(ate.map(key).filter((each) => !known.has(each)));
          const reaction = mealReaction(
            ate.map((each) => food(each, 3)),
            { grams: 0, goal: 30, plants: had.map((each) => food(each)) },
          );
          const expected =
            fresh.size > 1
              ? `Mmm. ${fresh.size} new crowds moved in.`
              : fresh.size === 1
                ? 'Mmm. A new crowd moved in.'
                : undefined;
          if (expected && ate.length * 3 < 30) expect(reaction.line).toBe(expected);
        },
      ),
      runs,
    );
  });
});
