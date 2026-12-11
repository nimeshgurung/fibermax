function channel(value: number) {
  'worklet';
  return Math.round(Math.min(255, Math.max(0, value * 255)))
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();
}

const toTenth = (percent: number) => Number(Math.min(100, Math.max(0, percent)).toFixed(1)) / 100;

export function hslChannels(hue: number, s: number, l: number): [number, number, number] {
  'worklet';
  const h = (((hue % 360) + 360) % 360) / 360;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h * 12) % 12;
    return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
  };
  return [f(0), f(8), f(4)];
}

export function hsl(hue: number, saturation: number, lightness: number): string {
  const [r, g, b] = hslChannels(hue, toTenth(saturation), toTenth(lightness));
  return `#${channel(r)}${channel(g)}${channel(b)}`;
}

export function withAlpha(hex: string, alpha: number): string {
  'worklet';
  return `${hex.slice(0, 7)}${channel(alpha)}`;
}

export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;

export type Rgba = readonly [red: number, green: number, blue: number, alpha: number];

export function parseHex(hex: string): Rgba {
  const read = (start: number) => parseInt(hex.slice(start, start + 2), 16) / 255;
  return [read(1), read(3), read(5), hex.length > 7 ? read(7) : 1];
}

function toHex([red, green, blue]: Rgba): string {
  return `#${channel(red)}${channel(green)}${channel(blue)}`;
}

export function mix(from: string, to: string, amountOfTo: number): string {
  const start = parseHex(from);
  const end = parseHex(to);
  return toHex([
    lerp(start[0], end[0], amountOfTo),
    lerp(start[1], end[1], amountOfTo),
    lerp(start[2], end[2], amountOfTo),
    1,
  ]);
}
