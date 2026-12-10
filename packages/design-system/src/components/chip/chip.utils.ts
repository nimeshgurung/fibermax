import type { IconName } from '../../icons';
import type { FamilyColors, FamilySwatch } from '../../tokens';

export type FoodFamily = number | 'nonPlant';

export function chipColors(selected: boolean, disabled: boolean) {
  if (disabled) {
    return {
      container: 'surfaceVariant',
      border: 'surfaceVariant',
      content: 'textDisabled',
    } as const;
  }
  if (selected) {
    return {
      container: 'primaryContainer',
      border: 'primaryContainer',
      content: 'onPrimaryContainer',
    } as const;
  }
  return { container: 'surfaceRaised', border: 'outline', content: 'text' } as const;
}

export function chipLeadingIcon(
  selected: boolean,
  icon: IconName | undefined,
): IconName | undefined {
  return selected ? 'check' : icon;
}

export function foodChipSwatch(colors: FamilyColors, family: FoodFamily): FamilySwatch {
  if (family === 'nonPlant') return colors.nonPlant;
  const count = colors.families.length;
  return colors.families[((family % count) + count) % count] ?? colors.nonPlant;
}

export function foodChipAccessibilityLabel(label: string, grams: number | undefined): string {
  return grams === undefined ? label : `${label}, ${grams} grams of fibre`;
}
