const FIRST_STEP_SECONDS = 1 / 60;
const MAX_STEP_SECONDS = 0.05;

type FrameClock = { lastTimestamp: number; stepped: boolean };

export function frameStep(clock: FrameClock, now: number): number {
  'worklet';
  if (now === clock.lastTimestamp) return 0;
  const elapsed = (now - clock.lastTimestamp) / 1000;
  const dt = clock.stepped ? Math.min(Math.max(elapsed, 0), MAX_STEP_SECONDS) : FIRST_STEP_SECONDS;
  clock.stepped = true;
  clock.lastTimestamp = now;
  return dt;
}
