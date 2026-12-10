export type DetentStep = 'expand' | 'collapse';

function clampIndex(index: number, count: number): number {
  return Math.min(Math.max(index, 0), Math.max(count - 1, 0));
}

export function toggledDetent(index: number, count: number): number {
  return index === 0 ? clampIndex(1, count) : 0;
}

export function steppedDetent(index: number, step: DetentStep, count: number): number {
  return clampIndex(step === 'expand' ? index - 1 : index + 1, count);
}

export function sheetBodyHeight(windowHeight: number, snapPoints: readonly number[]): number {
  return Math.max(0, windowHeight - (snapPoints[0] ?? 0));
}
