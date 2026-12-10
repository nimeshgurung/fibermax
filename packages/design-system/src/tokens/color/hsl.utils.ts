const channel = (value: number) =>
  Math.round(Math.min(255, Math.max(0, value * 255)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();

export function hsl(hue: number, saturation: number, lightness: number): string {
  const h = (((hue % 360) + 360) % 360) / 360;
  const s = Math.min(100, Math.max(0, saturation)) / 100;
  const l = Math.min(100, Math.max(0, lightness)) / 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h * 12) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return `#${channel(f(0))}${channel(f(8))}${channel(f(4))}`;
}

export function withAlpha(hex: string, alpha: number): string {
  return `${hex}${channel(alpha)}`;
}

export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
