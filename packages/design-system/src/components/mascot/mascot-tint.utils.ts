import { lerp, moodFromProgress, parseHex } from '../../tokens';
import type { Palette } from '../../tokens';

type Matrix3 = readonly number[];

const LUMINANCE = [0.213, 0.715, 0.072] as const;
const DULLEST_FUR = 0.14;
const BRIGHTEST_FUR = 1.04;
const IDENTITY_ALPHA_ROW = [0, 0, 0, 1, 0] as const;

const greyscale: Matrix3 = [...LUMINANCE, ...LUMINANCE, ...LUMINANCE];

function hueRotation(degrees: number): Matrix3 {
  const radians = (degrees * Math.PI) / 180;
  const cos = Math.cos(radians);
  const sin = Math.sin(radians);
  const [r, g, b] = LUMINANCE;
  return [
    r + cos * (1 - r) - sin * r,
    g - cos * g - sin * g,
    b - cos * b + sin * (1 - b),
    r - cos * r + sin * 0.143,
    g + cos * (1 - g) + sin * 0.14,
    b - cos * b - sin * 0.283,
    r - cos * r - sin * (1 - r),
    g - cos * g + sin * g,
    b + cos * (1 - b) + sin * b,
  ];
}

function multiply(left: Matrix3, right: Matrix3): Matrix3 {
  return Array.from({ length: 9 }, (_, cell) => {
    const row = Math.floor(cell / 3);
    const column = cell % 3;
    let sum = 0;
    for (let step = 0; step < 3; step += 1) {
      sum += (left[row * 3 + step] ?? 0) * (right[step * 3 + column] ?? 0);
    }
    return sum;
  });
}

function toColorMatrix(matrix: Matrix3, brightness: number): number[] {
  const scaled = matrix.map((value) => value * brightness);
  return [
    ...scaled.slice(0, 3),
    0,
    0,
    ...scaled.slice(3, 6),
    0,
    0,
    ...scaled.slice(6, 9),
    0,
    0,
    ...IDENTITY_ALPHA_ROW,
  ];
}

export function mascotTint(palette: Palette) {
  const rotation = hueRotation(palette.mascotHueRotation);
  return {
    colour: toColorMatrix(rotation, palette.mascotBrightness),
    grey: toColorMatrix(multiply(greyscale, rotation), palette.mascotBrightness),
  };
}

const COLOR_MATRIX_ROW = 5;

export function tintHex(hex: string, matrix: readonly number[]): string {
  const [red, green, blue] = parseHex(hex);
  const channel = (row: number) =>
    (matrix[row * COLOR_MATRIX_ROW] ?? 0) * red +
    (matrix[row * COLOR_MATRIX_ROW + 1] ?? 0) * green +
    (matrix[row * COLOR_MATRIX_ROW + 2] ?? 0) * blue;
  return rgbHex(channel(0), channel(1), channel(2));
}

function rgbHex(red: number, green: number, blue: number): string {
  const part = (value: number) =>
    Math.round(Math.min(1, Math.max(0, value)) * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${part(red)}${part(green)}${part(blue)}`;
}

export function furSaturation(progress: number): number {
  return Math.min(1, lerp(DULLEST_FUR, BRIGHTEST_FUR, moodFromProgress(progress)));
}

const PORTRAIT_SATURATION = 1.04;

function saturation(amount: number): Matrix3 {
  const [r, g, b] = LUMINANCE;
  return [
    r + (1 - r) * amount,
    g - g * amount,
    b - b * amount,
    r - r * amount,
    g + (1 - g) * amount,
    b - b * amount,
    r - r * amount,
    g - g * amount,
    b + (1 - b) * amount,
  ];
}

export function portraitTint(palette: Palette): number[] {
  const rotation = hueRotation(palette.mascotHueRotation);
  return toColorMatrix(
    multiply(saturation(PORTRAIT_SATURATION), rotation),
    palette.mascotBrightness,
  );
}
