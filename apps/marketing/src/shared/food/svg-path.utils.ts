export function ellipse(
  [cx, cy]: readonly [number, number],
  rx: number,
  ry: number,
  angle = 0,
): string {
  const radians = (angle * Math.PI) / 180;
  const dx = Math.cos(radians) * rx;
  const dy = Math.sin(radians) * rx;
  const arc = `A${rx} ${ry} ${angle} 1 0`;
  return `M${cx - dx} ${cy - dy} ${arc} ${cx + dx} ${cy + dy} ${arc} ${cx - dx} ${cy - dy}Z`;
}

export function circle(cx: number, cy: number, r: number): string {
  return ellipse([cx, cy], r, r);
}
