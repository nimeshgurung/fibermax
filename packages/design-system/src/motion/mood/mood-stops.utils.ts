const MOOD_STOP_COUNT = 13;

export function moodStops(count: number = MOOD_STOP_COUNT): number[] {
  return Array.from({ length: count }, (_, index) => (index / (count - 1)) ** 2);
}
