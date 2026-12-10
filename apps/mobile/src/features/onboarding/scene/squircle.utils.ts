const SMOOTHING = 0.6;
const DEGREE = Math.PI / 180;

const numbers = (...values: number[]) => values.map((value) => +value.toFixed(3)).join(' ');

function corner(r: number, smoothing: number) {
  const p = (1 + smoothing) * r;
  const arc = Math.SQRT2 * r * Math.sin(45 * (1 - smoothing) * DEGREE);
  const c = r * Math.tan(22.5 * smoothing * DEGREE) * Math.cos(45 * smoothing * DEGREE);
  const d = c * Math.tan(45 * smoothing * DEGREE);
  const b = (p - arc - c - d) / 3;
  const a = 2 * b;
  return { p, arc, c, d, b, a, e: a + b + c };
}

export function squirclePath(w: number, h: number, radius: number, smooth = SMOOTHING): string {
  const bud = Math.min(w, h) / 2;
  const r = Math.min(radius, bud);
  const s = Math.max(0, Math.min(smooth, bud / r - 1));
  const { p, arc, c, d, b, a, e } = corner(r, s);
  return [
    `M${numbers(w - p, 0)}`,
    `c${numbers(a, 0, a + b, 0, e, d)}`,
    `a${numbers(r, r, 0, 0, 1, arc, arc)}`,
    `c${numbers(d, c, d, b + c, d, e)}`,
    `L${numbers(w, h - p)}`,
    `c${numbers(0, a, 0, a + b, -d, e)}`,
    `a${numbers(r, r, 0, 0, 1, -arc, arc)}`,
    `c${numbers(-c, d, -b - c, d, -e, d)}`,
    `L${numbers(p, h)}`,
    `c${numbers(-a, 0, -a - b, 0, -e, -d)}`,
    `a${numbers(r, r, 0, 0, 1, -arc, -arc)}`,
    `c${numbers(-d, -c, -d, -b - c, -d, -e)}`,
    `L${numbers(0, p)}`,
    `c${numbers(0, -a, 0, -a - b, d, -e)}`,
    `a${numbers(r, r, 0, 0, 1, arc, -arc)}`,
    `c${numbers(c, -d, b + c, -d, e, -d)}Z`,
  ].join('');
}
