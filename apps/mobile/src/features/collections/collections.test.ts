import { describe, expect, it, vi } from 'vitest';
import { eatenPlant } from '@/shared/plants';
import { collectionSets } from './collections.data';
import {
  chipsFor,
  circleKind,
  collect,
  foodTileLook,
  gridCell,
  heroWords,
  labelTone,
  openFoodOf,
  openSlotOf,
  slotDetailLines,
  slotFaceOf,
  slotFill,
  slotHueOf,
  slotState,
  stillToFind,
} from './collections.utils';

vi.mock('@fibermax/design-system', () => import('@fibermax/design-system/tokens'));

const bacteria = collectionSets[0];

describe('collections', () => {
  const collected = collect([eatenPlant('Broccoli'), eatenPlant('Oats')]);

  it('puts this week’s new foods first and keeps the earlier ones', () => {
    expect(collected[0]?.plant.name).toBe('broccoli');
    expect(collected[0]?.thisWeek).toBe(true);
    expect(collected.find((each) => each.plant.name === 'oats')?.thisWeek).toBe(false);
    expect(collected).toHaveLength(16);
    expect(stillToFind(collected)).toHaveLength(62 - 16);
  });

  it('counts the foods in the collection and the new ones this week', () => {
    expect(heroWords(collected)).toEqual({
      title: 'foods in your collection',
      note: '1 new this week. 46 more to find. Every different plant food counts.',
    });
  });

  it('fills a gut bacteria slot from the fibres each food carries', () => {
    if (!bacteria) throw new Error('missing set');
    const starch = slotFill(bacteria, 'starch', collected);
    expect(starch).toMatchObject({ count: 5, need: 5, full: true });
    const bifido = slotFill(bacteria, 'bifido', collected);
    expect(bifido.part || bifido.full).toBe(true);
  });

  it('suggests foods still to find for a slot that is not full', () => {
    if (!bacteria) throw new Error('missing set');
    const slot = bacteria.slots.find((each) => each.id === 'bifido');
    if (!slot) throw new Error('missing slot');
    const lines = slotDetailLines(bacteria, slot, collected);
    expect(lines[0]?.muted).toBe(false);
    expect(lines[1]?.text).toMatch(/^From your /);
  });

  it('lists every set slot a food counts towards', () => {
    const oats = collected.find((each) => each.plant.name === 'oats')?.plant;
    if (!oats) throw new Error('missing oats');
    expect(chipsFor(oats)).toEqual([
      'Plant fibre breakers',
      'Butyrate makers',
      'Starch eaters',
      'Beta-glucan',
      'Resistant starch',
      'Grains',
      'Brown',
    ]);
  });

  it('draws each slot from how full it is', () => {
    const [bugs, , groups, colours] = collectionSets;
    if (!bugs || !groups || !colours) throw new Error('missing sets');
    const starchSlot = bugs.slots[0];
    const whiteSlot = colours.slots.find((slot) => slot.id === 'white');
    const seaweedSlot = groups.slots.find((slot) => slot.id === 'seaweed');
    if (!starchSlot || !whiteSlot || !seaweedSlot) throw new Error('missing slots');
    const starch = slotFill(bugs, starchSlot.id, collected);
    expect(slotHueOf(bugs, starchSlot, starch)).toEqual({ from: 'family', kind: 5 });
    expect(slotFaceOf(bugs, starchSlot, starch)).toEqual({ show: 'glyph', kind: 5, fade: 'full' });
    expect(circleKind(bugs, starch)).toBe('full');
    expect(slotState(starch)).toBe('complete');
    const white = slotFill(colours, 'white', collected);
    expect(slotFaceOf(colours, whiteSlot, white)).toEqual({ show: 'tick', light: true });
    expect(circleKind(colours, white)).toBe('solid');
    const seaweed = slotFill(groups, 'seaweed', collected);
    expect(slotHueOf(groups, seaweedSlot, seaweed)).toEqual({ from: 'deep' });
    expect(slotFaceOf(groups, seaweedSlot, seaweed)).toEqual({ show: 'unknown' });
    expect(circleKind(groups, seaweed)).toBe('dashed');
    expect(slotState(seaweed)).toBe('not yet');
    expect(labelTone(false, seaweed.status)).toBe('mute');
    expect(labelTone(true, seaweed.status)).toBe('number');
    expect(slotDetailLines(groups, seaweedSlot, collected)[0]).toEqual({
      text: 'Not yet. Try seaweed.',
      muted: true,
    });
  });

  it('opens the detail for the tapped food or slot', () => {
    const broccoli = collected[0]?.plant;
    if (!broccoli || !bacteria) throw new Error('missing data');
    expect(openFoodOf(`f:${broccoli.id}`, collected)).toEqual({ plant: broccoli, todo: false });
    expect(openFoodOf('bug:starch', collected)).toBeNull();
    expect(openSlotOf(bacteria, 'bug:bifido')?.label).toBe('Bifido');
    expect(foodTileLook(true, false, false)).toMatchObject({ tone: 'mute', badge: false });
    expect(foodTileLook(false, true, true)).toMatchObject({ tone: 'number', badge: true });
    expect(gridCell(334, 4, 4)).toBe(80.5);
    expect(gridCell(0, 4, 4)).toBe(0);
  });
});
