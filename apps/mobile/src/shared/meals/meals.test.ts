import { foodGroups } from '@fibermax/api-contract';
import fc from 'fast-check';
import { describe, expect, it } from 'vitest';
import { foodCatalogue, pastWeekMenus } from './meals.data';
import { getMealsState, logMeal, resetToday } from './meals.store';
import {
  dayKey,
  microbeKind,
  pastWeekMeals,
  plantsIn,
  summariseMeals,
  toMealRow,
} from './meals.utils';
import { microbeKindCount } from './microbe-kinds.data';

const usualFoods = [
  { words: 'porridge', label: 'Porridge', grams: 4, group: 'grains' as const },
  { words: 'crisps', label: 'Crisps', grams: 1, group: 'not-plant' as const },
];

const today = () => summariseMeals(getMealsState(), usualFoods, new Date());

describe('meals store', () => {
  it('adds a food to today and updates the total, the plants and the week', () => {
    resetToday();
    const pear = foodCatalogue.find((food) => food.label === 'Pear');
    if (!pear) throw new Error('The catalogue needs a pear.');
    const before = today();

    const meal = logMeal([pear]);
    const after = today();

    expect(after.todayGrams).toBe(before.todayGrams + pear.grams);
    expect(after.todayPlants.length).toBe(before.todayPlants.length + 1);
    expect(after.today.map((entry) => entry.id)).toContain(meal.id);
    expect(after.weekPlants.map((food) => food.label)).toContain('Pear');
    expect(getMealsState().freshId).toBe(meal.id);

    resetToday();
    expect(today().todayGrams).toBe(before.todayGrams);
  }, 60_000);

  it('times each usual food by the meal it was eaten at', () => {
    resetToday();
    const day = [
      { words: 'banana', label: 'Banana', grams: 3, group: 'fruit' as const, meal: 0 },
      { words: 'oats', label: 'Oats', grams: 4, group: 'grains' as const, meal: 0 },
      { words: 'oats', label: 'Lentil soup', grams: 8, group: 'legumes' as const, meal: 1 },
      { words: 'rice', label: 'Brown rice', grams: 2, group: 'grains' as const, meal: 2 },
      { words: 'apple', label: 'Apple', grams: 2, group: 'fruit' as const, meal: 3 },
      { words: 'nuts', label: 'Almonds', grams: 3, group: 'nuts-seeds' as const, meal: 3 },
    ];
    const times = summariseMeals(getMealsState(), day, new Date()).today.map((meal) => [
      meal.foods[0]?.label,
      toMealRow(meal).time,
    ]);

    expect(Object.fromEntries(times)).toEqual({
      Banana: '08:10',
      Oats: '08:10',
      'Lentil soup': '12:40',
      'Brown rice': '18:30',
      Apple: '15:30',
      Almonds: '15:30',
    });
  });
});

const runs = { seed: 20261211, numRuns: 400 };
const zones = ['Europe/London', 'America/Sao_Paulo', 'Australia/Lord_Howe', 'America/Havana'];
const anyDate = fc.date({
  min: new Date(2000, 0, 1),
  max: new Date(2099, 11, 31),
  noInvalidDate: true,
});
const tenths = fc.integer({ min: 0, max: 400 }).map((tenth) => tenth / 10);
const groups = fc.constantFrom(...foodGroups);
const anyLabel = fc.oneof(
  fc.constantFrom('Pear', 'pear', ' Pear ', 'PEAR', 'פרי', 'حمص', '🥦', '', '   '),
  fc.string({ unit: 'grapheme', maxLength: 300 }),
);
const anyFood = fc.record({
  label: anyLabel,
  grams: tenths,
  group: groups,
  emoji: fc.constant(''),
});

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

const loggedDays = (now: Date) =>
  fc
    .array(
      fc.record({
        back: fc.integer({ min: 0, max: 20 }),
        minute: fc.integer({ min: 0, max: 1439 }),
        foods: fc.array(anyFood, { maxLength: 6 }),
      }),
      { maxLength: 12 },
    )
    .map((rows) =>
      rows.map((row, index) => ({
        id: `meal-${index}`,
        day: dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - row.back)),
        minute: row.minute,
        foods: row.foods,
      })),
    );

describe('meal maths', () => {
  it('keeps totals finite, never negative and free of float noise', () => {
    fc.assert(
      fc.property(
        anyDate.chain((now) => fc.tuple(fc.constant(now), loggedDays(now))),
        ([now, meals]) => {
          const view = summariseMeals({ added: meals, past: meals }, [], now);
          const totals = [view.todayGrams, ...Object.values(view.fibreByDay)];
          for (const grams of totals) {
            expect(Number.isFinite(grams)).toBe(true);
            expect(grams).toBeGreaterThanOrEqual(0);
            expect(String(grams)).toMatch(/^\d+(\.\d)?$/);
          }
        },
      ),
      runs,
    );
  });

  it('counts each plant once, whatever its case or spacing', () => {
    fc.assert(
      fc.property(fc.array(anyFood, { maxLength: 30 }), (foods) => {
        const plants = plantsIn([{ id: 'one', day: '2026-12-11', minute: 0, foods }]);
        const keys = plants.map((food) => food.label.trim().toLowerCase());
        expect(new Set(keys).size).toBe(keys.length);
        expect(plants.every((food) => food.group !== 'not-plant')).toBe(true);
      }),
      runs,
    );
  });

  it('lists every meal newest first across days', () => {
    fc.assert(
      fc.property(
        anyDate.chain((now) => fc.tuple(fc.constant(now), loggedDays(now))),
        ([now, meals]) => {
          const order = summariseMeals({ added: [], past: meals }, [], now).allMeals.map(
            (meal) => `${meal.day} ${String(meal.minute).padStart(4, '0')}`,
          );
          expect(order).toEqual([...order].sort().reverse());
        },
      ),
      runs,
    );
  });

  it('builds the past days from the days just before today in any time zone', () => {
    inZones(() => {
      fc.assert(
        fc.property(anyDate, (now) => {
          const days = [...new Set(pastWeekMeals(now).map((meal) => meal.day))];
          const expected = Array.from({ length: pastWeekMenus.length }, (_, back) =>
            dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - back - 1)),
          );
          expect(days.sort()).toEqual(expected.sort());
          expect(days).not.toContain(dayKey(now));
        }),
        { ...runs, numRuns: 150 },
      );
    });
  }, 60_000);

  it('gives every food a microbe kind and every meal a clock time', () => {
    fc.assert(
      fc.property(anyFood, fc.integer({ min: 0, max: 1439 }), (food, minute) => {
        const kind = microbeKind(food);
        expect(Number.isInteger(kind)).toBe(true);
        expect(kind).toBeGreaterThanOrEqual(-1);
        expect(kind).toBeLessThan(microbeKindCount);
        const row = toMealRow({ id: 'one', day: '2026-12-11', minute, foods: [food] });
        expect(row.time).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
      }),
      runs,
    );
  });

  it('keeps the food data inside the contract', () => {
    const menus = pastWeekMenus.flatMap((menu) => menu.flatMap((meal) => meal.foods));
    for (const food of [...foodCatalogue, ...menus]) {
      expect(food.label.trim().length).toBeGreaterThan(0);
      expect(foodGroups).toContain(food.group);
      expect(Number.isFinite(food.grams) && food.grams >= 0).toBe(true);
    }
  });
});
