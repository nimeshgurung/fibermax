import type { FontWeightToken, IconArtColor } from '../../tokens';

export type IconThemePaint = 'current' | 'deep' | 'deepWash' | 'onDeep';

export type IconPaint = IconThemePaint | IconArtColor;

export type IconStroke = {
  paint: IconPaint;
  width: number;
  opacity?: number;
};

export type IconFill = {
  paint: IconPaint;
  opacity?: number;
  rule?: 'evenodd';
};

type IconShapeStyle = {
  stroke?: IconStroke;
  fill?: IconFill;
  opacity?: number;
  transform?: string;
};

export type IconDatePart = 'weekday' | 'day';

export type IconShape = IconShapeStyle &
  (
    | { kind: 'path'; d: string }
    | { kind: 'circle'; cx: number; cy: number; r: number }
    | {
        kind: 'date';
        part: IconDatePart;
        x: number;
        y: number;
        fontSize: number;
        weight: FontWeightToken;
      }
  );

type IconViewBox = readonly [minX: number, minY: number, width: number, height: number];

export type IconGlyph = {
  viewBox: IconViewBox;
  shapes: readonly IconShape[];
  selected?: readonly IconShape[];
};
