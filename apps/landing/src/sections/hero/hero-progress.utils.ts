const STAGE_STARTS = [0, 0.34, 0.78] as const;

export function scrollProgress(top: number, height: number, viewport: number): number {
  const travel = height - viewport;
  if (travel <= 0) return 1;
  return Math.min(1, Math.max(0, -top / travel));
}

export function stageFor(progress: number): number {
  return STAGE_STARTS.reduce<number>(
    (stage, start, index) => (progress >= start ? index : stage),
    0,
  );
}
