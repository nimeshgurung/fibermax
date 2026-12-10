type HitInsets = {
  top: number;
  bottom: number;
  left: number;
  right: number;
};

export type RequestedHitSlop = number | Partial<HitInsets> | null | undefined;

type Size = {
  width: number;
  height: number;
};

function requestedSide(requested: RequestedHitSlop, side: keyof HitInsets): number {
  if (typeof requested === 'number') return requested;
  return requested?.[side] ?? 0;
}

export function minimumHitSlop(
  size: Size,
  minimum: number,
  requested?: RequestedHitSlop,
): HitInsets {
  const horizontal = Math.max(0, (minimum - size.width) / 2);
  const vertical = Math.max(0, (minimum - size.height) / 2);
  return {
    top: Math.max(requestedSide(requested, 'top'), vertical),
    bottom: Math.max(requestedSide(requested, 'bottom'), vertical),
    left: Math.max(requestedSide(requested, 'left'), horizontal),
    right: Math.max(requestedSide(requested, 'right'), horizontal),
  };
}
