import { hsl } from '@fibermax/design-system/tokens';
import { hairTones, skinTones, type PersonLook, type SetColors } from '../../shared/film';

export const cardboard = hsl(32, 46, 70);
export const cardboardDeep = hsl(30, 40, 56);
export const leafGreen = hsl(128, 42, 48);
export const potClay = hsl(16, 52, 60);

export function mover(c: SetColors): PersonLook {
  return {
    skin: skinTones[2] ?? c.soft,
    hair: hairTones[3] ?? c.ink,
    top: c.cloth(0),
    bottom: c.dark,
    hairStyle: 'curly',
  };
}

export function neighbour(c: SetColors): PersonLook {
  return {
    skin: skinTones[0] ?? c.soft,
    hair: hairTones[2] ?? c.ink,
    top: c.cloth(3),
    bottom: c.woodDeep,
    hairStyle: 'bun',
  };
}
