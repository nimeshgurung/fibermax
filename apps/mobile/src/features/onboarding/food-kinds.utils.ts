import type { FoodGroup, TallyFood, Tweak } from '@fibermax/api-contract';
import { fixedColors, hsl } from '@fibermax/design-system';
import type { Palette } from '@fibermax/design-system';
import { kindByGroup, kindByTweakId, kindByWord, plantColourByKind } from './food-kinds.data';

const CHIP = { saturation: 62, lightnessCap: 58, lightnessDrop: 10 } as const;
const PLAIN_CHIP = { saturation: 6, lightness: 56 } as const;

function matchKind(text: string): number | undefined {
  const lower = text.toLocaleLowerCase();
  let best: { at: number; length: number; kind: number } | undefined;
  for (const [word, kind] of kindByWord) {
    const at = lower.indexOf(word);
    if (at < 0) continue;
    if (!best || at < best.at || (at === best.at && word.length > best.length)) {
      best = { at, length: word.length, kind };
    }
  }
  return best?.kind;
}

function kindOfText(text: string, group: FoodGroup): number {
  return matchKind(text) ?? kindByGroup[group];
}

export function foodKind(food: Pick<TallyFood, 'label' | 'words' | 'group'>): number {
  return matchKind(food.label) ?? matchKind(food.words) ?? kindByGroup[food.group];
}

export function wordKind(text: string): number {
  return matchKind(text) ?? -1;
}

export function tweakKind(tweak: Pick<Tweak, 'id' | 'title' | 'group'>): number {
  return kindByTweakId[tweak.id] ?? kindOfText(tweak.title, tweak.group);
}

export function kindChipColour(palette: Palette, kind: number): string {
  const family = kind < 0 ? undefined : palette.families[kind % palette.families.length];
  if (!family) return hsl(palette.hue, PLAIN_CHIP.saturation, PLAIN_CHIP.lightness);
  const [shift, scale, lightness] = family;
  return hsl(
    palette.hue + shift,
    CHIP.saturation * scale,
    Math.min(CHIP.lightnessCap, lightness - CHIP.lightnessDrop),
  );
}

export function foodChipColour(palette: Palette, kind: number): string {
  return kind < 0 ? fixedColors.treatChip : kindChipColour(palette, kind);
}

export function plantColour(palette: Palette, kind: number): string {
  return plantColourByKind[kind] ?? kindChipColour(palette, kind);
}
