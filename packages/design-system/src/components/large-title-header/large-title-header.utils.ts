type LargeTitleCollapse = {
  largeShift: number;
  largeScale: number;
  largeOpacity: number;
  barOpacity: number;
  inlineOpacity: number;
};

export const largeTitleBehaviour = {
  inlineFadeStart: 0.6,
  maxStretch: 0.08,
  stretchDistance: 240,
} as const;

function unit(value: number): number {
  'worklet';
  return Math.min(1, Math.max(0, value));
}

export function largeTitleCollapse(offset: number, collapseDistance: number): LargeTitleCollapse {
  'worklet';
  const progress = collapseDistance > 0 ? unit(offset / collapseDistance) : 0;
  const pull = unit(-offset / largeTitleBehaviour.stretchDistance);
  const fadeStart = largeTitleBehaviour.inlineFadeStart;
  const inline = unit((progress - fadeStart) / (1 - fadeStart));
  return {
    largeShift: -offset,
    largeScale: 1 + pull * largeTitleBehaviour.maxStretch,
    largeOpacity: 1 - progress,
    barOpacity: progress,
    inlineOpacity: inline * inline * (3 - 2 * inline),
  };
}
