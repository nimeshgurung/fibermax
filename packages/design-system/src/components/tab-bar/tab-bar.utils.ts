export function tabBarLift(bottomInset: number, tuck: number, minimum: number): number {
  return Math.max(minimum, bottomInset - tuck);
}

export function tabSlotWidth(barWidth: number, count: number, padding: number): number {
  if (count <= 0) return 0;
  return Math.max(0, (barWidth - padding * 2) / count);
}

export function selectedTabIndex(keys: readonly string[], selectedKey: string): number {
  return Math.max(0, keys.indexOf(selectedKey));
}
