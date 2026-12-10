import { fixedColors, hsl, withAlpha } from '@fibermax/design-system/tokens';

const lamp = hsl(44, 95, 70);

export const room = {
  cream: hsl(42, 72, 93),
  creamDeep: hsl(38, 55, 84),
  lamp,
  glow: withAlpha(lamp, 0.55),
  glowSoft: withAlpha(lamp, 0),
  wood: hsl(28, 42, 60),
  woodDeep: hsl(26, 40, 46),
  pillow: fixedColors.white,
  curtain: hsl(18, 62, 78),
  curtainDeep: hsl(16, 52, 68),
  paper: hsl(44, 70, 95),
  crayon: hsl(18, 38, 32),
  crayonTint: hsl(330, 70, 90),
  pea: hsl(100, 55, 52),
  peaDeep: hsl(104, 50, 38),
  plate: fixedColors.white,
  plateRim: hsl(38, 30, 82),
  spoon: hsl(220, 8, 72),
  sky: hsl(32, 85, 86),
  skyDeep: hsl(18, 80, 80),
  shadow: withAlpha(fixedColors.black, 0.12),
};
