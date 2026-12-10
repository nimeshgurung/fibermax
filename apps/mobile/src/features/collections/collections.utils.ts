import type { FoodColourName } from '@fibermax/design-system';
import type { CataloguePlant, EatenPlant } from '@/shared/plants';
import {
  andList,
  capitalise,
  collectedBeforeThisWeek,
  orList,
  plantCatalogue,
} from '@/shared/plants';
import { collectionSets } from './collections.data';
import type {
  CircleKind,
  CollectedPlant,
  CollectionSet,
  SetSlot,
  SlotFace,
  SlotFill,
  SlotHue,
} from './collections.types';

const SHOWN_SOURCES = 4;
const IDEAS = 3;

export function collect(weekPlants: readonly EatenPlant[]): readonly CollectedPlant[] {
  const order: CollectedPlant[] = [];
  const seen = new Set<number>();
  const add = (plant: CataloguePlant | null | undefined, thisWeek: boolean) => {
    if (!plant || seen.has(plant.id)) return;
    seen.add(plant.id);
    order.push({ plant, thisWeek });
  };
  collectedBeforeThisWeek.forEach((name) => {
    add(
      plantCatalogue.find((each) => each.name === name),
      false,
    );
  });
  weekPlants.forEach((eaten) => {
    add(eaten.plant, true);
  });
  return order.reverse();
}

export function stillToFind(collected: readonly CollectedPlant[]): readonly CataloguePlant[] {
  const have = new Set(collected.map((each) => each.plant.id));
  return plantCatalogue.filter((plant) => !have.has(plant.id));
}

function fillsOf(set: CollectionSet, slotId: string, collected: readonly CollectedPlant[]) {
  return collected.map((each) => each.plant).filter((plant) => set.of(plant).includes(slotId));
}

export function slotFill(
  set: CollectionSet,
  slotId: string,
  collected: readonly CollectedPlant[],
): SlotFill {
  const list = fillsOf(set, slotId, collected);
  const count = Math.min(list.length, set.need);
  const status = count >= set.need ? 'full' : count > 0 ? 'part' : 'empty';
  return {
    count,
    need: set.need,
    full: status === 'full',
    part: status === 'part',
    status,
    latest: list[list.length - 1] ?? null,
  };
}

export function filledCount(set: CollectionSet, collected: readonly CollectedPlant[]) {
  return set.slots.filter((slot) => slotFill(set, slot.id, collected).full).length;
}

export function filledKeys(collected: readonly CollectedPlant[]): ReadonlySet<string> {
  return new Set(
    collectionSets.flatMap((set) =>
      set.slots
        .filter((slot) => slotFill(set, slot.id, collected).full)
        .map((slot) => `${set.id}:${slot.id}`),
    ),
  );
}

export function heroWords(collected: readonly CollectedPlant[]) {
  const newThisWeek = collected.filter((each) => each.thisWeek).length;
  const left = plantCatalogue.length - collected.length;
  return {
    title: collected.length === 1 ? 'food in your collection' : 'foods in your collection',
    note: `${newThisWeek ? `${newThisWeek} new this week. ` : ''}${left} more to find. Every different plant food counts.`,
  };
}

export function chipsFor(plant: CataloguePlant): readonly string[] {
  return collectionSets.flatMap((set) =>
    set.of(plant).map((id) => set.slots.find((slot) => slot.id === id)?.label ?? id),
  );
}

function slotLines(
  set: CollectionSet,
  slot: SetSlot,
  collected: readonly CollectedPlant[],
): readonly string[] {
  const list = fillsOf(set, slot.id, collected);
  const short = set.need - list.length;
  const have = new Set(collected.map((each) => each.plant.id));
  const ideas = plantCatalogue
    .filter((plant) => !have.has(plant.id) && set.of(plant).includes(slot.id))
    .slice(0, IDEAS)
    .map((plant) => plant.name);
  if (!list.length) return [ideas.length ? `Not yet. Try ${orList(ideas)}.` : 'Not yet.'];
  const names = andList(list.slice(0, SHOWN_SOURCES).map((plant) => plant.name));
  const more = list.length > SHOWN_SOURCES ? ` and ${list.length - SHOWN_SOURCES} more` : '';
  const lines = [`From your ${names}${more}.`];
  if (short > 0) {
    const noun = short === 1 ? 'food' : 'foods';
    lines.push(`${short} more ${noun} to fill it${ideas.length ? `. Try ${orList(ideas)}` : ''}.`);
  }
  return lines;
}

export function slotHueOf(set: CollectionSet, slot: SetSlot, fill: SlotFill): SlotHue {
  if (set.look === 'colour') return { from: 'food', colour: slot.id as FoodColourName };
  if (set.look === 'bug') return { from: 'family', kind: slot.kind ?? 0 };
  return fill.latest ? { from: 'food', colour: fill.latest.colour } : { from: 'deep' };
}

export function slotFaceOf(set: CollectionSet, slot: SetSlot, fill: SlotFill): SlotFace {
  if (set.look === 'colour') {
    return fill.full ? { show: 'tick', light: slot.id === 'white' } : { show: 'nothing' };
  }
  const kind = set.look === 'bug' ? slot.kind : fill.latest?.kind;
  if (kind === undefined) return { show: 'unknown' };
  const faded = set.look === 'bug' && fill.status === 'empty';
  return { show: 'glyph', kind, fade: faded ? 'faded' : fill.status };
}

export function circleKind(set: CollectionSet, fill: SlotFill): CircleKind {
  if (fill.full) return set.look === 'colour' ? 'solid' : 'full';
  if (fill.part) return 'part';
  return fill.need > 1 ? 'ringed' : 'dashed';
}

export function slotState(fill: SlotFill) {
  if (fill.full) return 'complete';
  return fill.need > 1 ? `${fill.count} of ${fill.need} foods` : 'not yet';
}

export function labelTone(open: boolean, status: SlotFill['status']) {
  if (open) return 'number';
  return status === 'empty' ? 'mute' : 'ink';
}

export function foodTileLook(todo: boolean, isNew: boolean, open: boolean) {
  const share = todo ? (open ? 0.1 : 0.05) : open ? 0.34 : 0.16;
  const suffix = todo ? ', not collected yet' : isNew ? ', new this week' : '';
  return {
    share,
    suffix,
    badge: isNew && !todo,
    tone: open ? 'number' : todo ? 'mute' : 'ink',
  } as const;
}

export const foodName = (plant: CataloguePlant) => capitalise(plant.name);

export function openFoodOf(openKey: string | null, collected: readonly CollectedPlant[]) {
  if (!openKey?.startsWith('f:')) return null;
  const plant = plantCatalogue.find((each) => `f:${each.id}` === openKey);
  if (!plant) return null;
  return { plant, todo: !collected.some((each) => each.plant.id === plant.id) };
}

export function openSlotOf(set: CollectionSet, openKey: string | null) {
  return set.slots.find((slot) => openKey === `${set.id}:${slot.id}`) ?? null;
}

export function gridCell(width: number, columns: number, gap: number) {
  return width > 0 ? (width - gap * (columns - 1)) / columns : 0;
}

export function slotDetailLines(
  set: CollectionSet,
  slot: SetSlot,
  collected: readonly CollectedPlant[],
): readonly { text: string; muted: boolean }[] {
  const note = slot.note ? [{ text: slot.note, muted: false }] : [];
  return [...note, ...slotLines(set, slot, collected).map((text) => ({ text, muted: true }))];
}
