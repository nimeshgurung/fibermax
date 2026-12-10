import { iconArtColor } from '../../tokens';
import type { IconFill, IconPaint, IconShape, IconStroke, IconThemePaint } from './icon.types';

export type IconThemeColors = Record<IconThemePaint, string>;

const DEEP_WASH_AMOUNT = 0.14;

const channels = (hex: string) =>
  [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));

export function mixHex(foreground: string, background: string, amount: number): string {
  const front = channels(foreground);
  const back = channels(background);
  const mixed = front.map((value, index) =>
    Math.round(value * amount + (back[index] ?? value) * (1 - amount)),
  );
  return `#${mixed.map((value) => value.toString(16).padStart(2, '0').toUpperCase()).join('')}`;
}

export function iconThemeColors(current: string, deep: string, onDeep: string): IconThemeColors {
  return { current, deep, onDeep, deepWash: mixHex(deep, onDeep, DEEP_WASH_AMOUNT) };
}

const isThemePaint = (paint: IconPaint): paint is IconThemePaint =>
  paint === 'current' || paint === 'deep' || paint === 'deepWash' || paint === 'onDeep';

export function resolveIconPaint(paint: IconPaint, colors: IconThemeColors): string {
  return isThemePaint(paint) ? colors[paint] : iconArtColor[paint];
}

const ROUNDED = { strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function strokeProps(stroke: IconStroke | undefined, colors: IconThemeColors, scale: number) {
  if (!stroke) return { ...ROUNDED, stroke: 'none', strokeWidth: 0, strokeOpacity: 1 };
  return {
    ...ROUNDED,
    stroke: resolveIconPaint(stroke.paint, colors),
    strokeWidth: stroke.width * scale,
    strokeOpacity: stroke.opacity ?? 1,
  };
}

function fillProps(fill: IconFill | undefined, colors: IconThemeColors) {
  if (!fill) return { fill: 'none', fillOpacity: 1, fillRule: 'nonzero' } as const;
  return {
    fill: resolveIconPaint(fill.paint, colors),
    fillOpacity: fill.opacity ?? 1,
    fillRule: fill.rule ?? 'nonzero',
  } as const;
}

export function iconPaintProps(shape: IconShape, colors: IconThemeColors, strokeScale: number) {
  return {
    ...strokeProps(shape.stroke, colors, strokeScale),
    ...fillProps(shape.fill, colors),
    opacity: shape.opacity ?? 1,
    transform: shape.transform,
  };
}
