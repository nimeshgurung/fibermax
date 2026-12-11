export type CrowdBox = { x0: number; x1: number; y0: number; y1: number };

export type CrowdPoint = { x: number; y: number };

export function seeded(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function crowdSlots(box: CrowdBox, count: number, seed: number): CrowdPoint[] {
  const random = seeded(seed);
  const width = box.x1 - box.x0;
  const height = box.y1 - box.y0;
  const cell = Math.sqrt((width * height) / count);
  const columns = Math.max(1, Math.round(width / cell));
  const rows = Math.max(1, Math.round(height / cell));
  const points: CrowdPoint[] = [];
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      points.push({
        x:
          box.x0 +
          (column + 0.5 + (random() - 0.5) * 0.85 + ((row % 2) - 0.5) * 0.4) * (width / columns),
        y: box.y0 + (row + 0.5 + (random() - 0.5) * 0.85) * (height / rows),
      });
    }
  }
  for (let index = points.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const held = points[index];
    const other = points[swap];
    if (held && other) {
      points[index] = other;
      points[swap] = held;
    }
  }
  return points;
}

export function crowdKind(random: () => number): number {
  return random() < 0.05 ? -1 : Math.floor(random() * 25);
}

export function wobble(x: number, seed: number): number {
  'worklet';
  const i = Math.floor(x);
  const f = x - i;
  const hashAt = (n: number) => {
    const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
    return (s - Math.floor(s)) * 2 - 1;
  };
  const smooth = f * f * (3 - 2 * f);
  return hashAt(i) + (hashAt(i + 1) - hashAt(i)) * smooth;
}

export function fraction(index: number, salt: number): number {
  'worklet';
  const s = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return s - Math.floor(s);
}
