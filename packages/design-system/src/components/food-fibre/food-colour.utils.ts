import type { ColorRole, ColorRoles } from '../../theme';
import { contrastRatio } from '../../tokens';
import type { FamilyColors, FamilySwatch } from '../../tokens';
import type { FoodFamily } from './food-fibre.types';

const TEXT_ROLES_ON_FILL: readonly ColorRole[] = ['text', 'surfaceRaised'];

export function foodSwatch(colors: FamilyColors, family: FoodFamily): FamilySwatch {
  if (family === null) return colors.nonPlant;
  const count = colors.families.length;
  return colors.families[((family % count) + count) % count] ?? colors.nonPlant;
}

export function readableTextRole(
  fill: string,
  roles: ColorRoles,
  candidates: readonly ColorRole[] = TEXT_ROLES_ON_FILL,
): ColorRole {
  let best: ColorRole = candidates[0] ?? 'text';
  let bestRatio = 0;
  for (const candidate of candidates) {
    const ratio = contrastRatio(roles[candidate], fill);
    if (ratio > bestRatio) {
      best = candidate;
      bestRatio = ratio;
    }
  }
  return best;
}

export function initialOf(name: string): string {
  const [first = ''] = Array.from(name.trim());
  return first.toLocaleUpperCase();
}
