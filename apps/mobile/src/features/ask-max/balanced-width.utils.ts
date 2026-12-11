export type BalancedFit = {
  text: string;
  lines?: number;
  tried?: number;
  kept?: number;
  settled: boolean;
};

export function nextBalancedFit(current: BalancedFit, widths: readonly number[]): BalancedFit {
  const count = current.lines ?? widths.length;
  if (widths.length > count) return { ...current, tried: current.kept, settled: true };
  if (count < 2) return { text: current.text, lines: count, settled: true };
  return {
    text: current.text,
    lines: count,
    kept: current.tried,
    tried: Math.max(...widths) - 1,
    settled: false,
  };
}
