import type { ColorScheme, StatusColors } from './color.types';
import { hsl } from './hsl.utils';
import { fixedColors } from './palette.data';

export const statusColors: Readonly<Record<ColorScheme, StatusColors>> = {
  light: {
    success: hsl(138, 52, 29),
    onSuccess: fixedColors.white,
    warning: hsl(26, 90, 34),
    onWarning: fixedColors.white,
    danger: hsl(357, 72, 43),
    onDanger: fixedColors.white,
  },
  dark: {
    success: hsl(136, 52, 58),
    onSuccess: hsl(136, 40, 9),
    warning: hsl(36, 92, 58),
    onWarning: hsl(36, 40, 9),
    danger: hsl(4, 90, 70),
    onDanger: hsl(4, 40, 10),
  },
};
