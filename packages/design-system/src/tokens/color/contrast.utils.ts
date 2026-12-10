import { lerp, mix, parseHex } from './hsl.utils';
import type { Rgba } from './hsl.utils';

export const contrastMinimum = {
  bodyText: 4.5,
  largeText: 3,
  interface: 3,
} as const;

const linearChannel = (value: number) =>
  value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;

function luminance([red, green, blue]: Rgba): number {
  return 0.2126 * linearChannel(red) + 0.7152 * linearChannel(green) + 0.0722 * linearChannel(blue);
}

function composite(foreground: Rgba, background: Rgba): Rgba {
  const alpha = foreground[3];
  return [
    lerp(background[0], foreground[0], alpha),
    lerp(background[1], foreground[1], alpha),
    lerp(background[2], foreground[2], alpha),
    1,
  ];
}

export function contrastRatio(foreground: string, background: string): number {
  const base = parseHex(background);
  const top = luminance(composite(parseHex(foreground), base));
  const bottom = luminance(base);
  return (Math.max(top, bottom) + 0.05) / (Math.min(top, bottom) + 0.05);
}

const ADJUST_STEPS = 50;

export function ensureContrast(
  color: string,
  backgrounds: readonly string[],
  minimum: number,
  toward: string,
): string {
  const passes = (candidate: string) =>
    backgrounds.every((background) => contrastRatio(candidate, background) >= minimum);
  for (let step = 0; step < ADJUST_STEPS; step += 1) {
    const candidate = step === 0 ? color : mix(color, toward, step / ADJUST_STEPS);
    if (passes(candidate)) return candidate;
  }
  return toward;
}

export function readableOn(
  background: string,
  candidates: readonly [string, ...string[]],
  minimum: number = contrastMinimum.bodyText,
): string {
  const passing = candidates.find((candidate) => contrastRatio(candidate, background) >= minimum);
  if (passing) return passing;
  return candidates.reduce((best, candidate) =>
    contrastRatio(candidate, background) > contrastRatio(best, background) ? candidate : best,
  );
}
