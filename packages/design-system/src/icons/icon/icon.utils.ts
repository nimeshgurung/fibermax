import { iconSize } from '../../tokens';
import { OPTICAL_STROKE_EXPONENT, iconWeight } from './icon.constants';
import type { IconWeight } from './icon.constants';
import type { IconProps } from './icon-props.types';
import { iconGlyphs } from './icon-registry.data';
import type { IconDatePart, IconGlyph, IconShape } from './icon.types';

export function iconStrokeScale(gridSize: number, renderSize: number, weight: IconWeight): number {
  return iconWeight[weight] * (gridSize / renderSize) ** OPTICAL_STROKE_EXPONENT;
}

export function iconLayout({ name, size, color, weight, selected }: IconProps) {
  const glyph: IconGlyph = iconGlyphs[name];
  const dimension = iconSize[size ?? 'lg'];
  const [, , gridWidth, gridHeight] = glyph.viewBox;
  return {
    dimension,
    color: color ?? 'text',
    viewBox: glyph.viewBox.join(' '),
    strokeScale: iconStrokeScale(Math.max(gridWidth, gridHeight), dimension, weight ?? 'regular'),
    shapes: selected && glyph.selected ? glyph.selected : glyph.shapes,
  } as const;
}

export function iconAccessibility(label: string | undefined) {
  if (label === undefined) {
    return {
      accessible: false,
      accessibilityRole: 'none',
      accessibilityElementsHidden: true,
      importantForAccessibility: 'no-hide-descendants',
    } as const;
  }
  return {
    accessible: true,
    accessibilityRole: 'image',
    accessibilityLabel: label,
    accessibilityElementsHidden: false,
    importantForAccessibility: 'yes',
  } as const;
}

export function iconDateLabel(part: IconDatePart, date: Date, locale?: string): string {
  if (part === 'day') return String(date.getDate());
  return new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date);
}

export function iconShapeKey(shape: IconShape): string {
  switch (shape.kind) {
    case 'path':
      return `path ${shape.transform ?? ''} ${shape.d}`;
    case 'circle':
      return `circle ${shape.cx} ${shape.cy} ${shape.r}`;
    case 'date':
      return `date ${shape.part}`;
  }
}
