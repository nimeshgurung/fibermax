import { hairTones, setColors, skinTones, type PersonLook } from '../../shared/film';
import type { PaletteName } from '@fibermax/design-system/tokens';

export function family(palette: PaletteName): { parent: PersonLook; child: PersonLook } {
  const c = setColors(palette);
  return {
    parent: {
      skin: skinTones[2] ?? c.soft,
      hair: hairTones[0] ?? c.ink,
      top: c.cloth(0),
      bottom: c.dark,
      hairStyle: 'long',
    },
    child: {
      skin: skinTones[2] ?? c.soft,
      hair: hairTones[3] ?? c.ink,
      top: c.cloth(3),
      bottom: c.cloth(3),
      hairStyle: 'curly',
    },
  };
}
