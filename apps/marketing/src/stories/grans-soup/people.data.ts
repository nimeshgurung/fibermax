import { hairTones, skinTones, type PersonLook, type SetColors } from '../../shared/film';

export function grandchild(c: SetColors): PersonLook {
  return {
    skin: skinTones[2] ?? c.soft,
    hair: hairTones[0] ?? c.ink,
    top: c.cloth(1),
    bottom: c.dark,
    hairStyle: 'curly',
  };
}

export function gran(c: SetColors): PersonLook {
  return {
    skin: skinTones[0] ?? c.soft,
    hair: hairTones[2] ?? c.metal,
    top: c.cloth(3),
    bottom: c.dark,
    hairStyle: 'bun',
  };
}
