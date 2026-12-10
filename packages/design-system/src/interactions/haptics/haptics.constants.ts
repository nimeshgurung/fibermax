import type { HapticName } from './haptics.types';

export const hapticNames = [
  'selection',
  'impactLight',
  'impactMedium',
  'impactHeavy',
  'success',
  'warning',
  'error',
] as const satisfies readonly HapticName[];

export const hapticForInteraction = {
  selectionChange: 'selection',
  toggle: 'selection',
  primaryAction: 'impactLight',
  longPress: 'impactMedium',
  capture: 'impactHeavy',
  taskComplete: 'success',
  destructiveConfirm: 'warning',
  failure: 'error',
} as const satisfies Record<string, HapticName>;

export type HapticInteraction = keyof typeof hapticForInteraction;
