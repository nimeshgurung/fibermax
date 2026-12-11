import type { ColorRole } from '../../theme';

export const screenGradient = {
  top: 'sky',
  bottom: 'surface',
  bottomStop: 0.66,
} as const satisfies { top: ColorRole; bottom: ColorRole; bottomStop: number };

export type ScreenBackgroundStyle = 'gradient' | 'plain';
