import {
  fixedColors,
  hsl,
  palettes,
  withAlpha,
  type PaletteName,
} from '@fibermax/design-system/tokens';

export const skinTones = [hsl(28, 62, 82), hsl(26, 46, 64), hsl(22, 42, 46), hsl(20, 38, 32)];

export const hairTones = [hsl(24, 34, 22), hsl(32, 48, 38), hsl(30, 8, 86), hsl(14, 58, 36)];

export function setColors(palette: PaletteName) {
  const { hue } = palettes[palette];
  return {
    wall: hsl(hue, 34, 95),
    wallDeep: hsl(hue, 26, 88),
    floor: hsl(hue - 24, 22, 84),
    wood: hsl(30, 42, 66),
    woodDeep: hsl(28, 38, 50),
    paper: hsl(44, 70, 96),
    metal: hsl(hue, 10, 78),
    plate: fixedColors.white,
    ink: hsl(hue, 30, 18),
    soft: hsl(hue, 30, 70),
    shadow: withAlpha(fixedColors.black, 0.12),
    cloth: (index: number) => hsl(hue + 40 + index * 67, 52, 62),
    warm: hsl(38, 90, 72),
    grey: hsl(hue, 8, 91),
    greyDeep: hsl(hue, 8, 80),
    dark: hsl(hue, 14, 28),
  };
}

export type SetColors = ReturnType<typeof setColors>;
