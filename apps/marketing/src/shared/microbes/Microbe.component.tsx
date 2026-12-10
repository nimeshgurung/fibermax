import { fixedColors, withAlpha } from '@fibermax/design-system/tokens';
import { microbeShapes, type ShapePart } from './microbe-shapes.data';

const OUTLINE = 4.2;
const highlight = withAlpha(fixedColors.white, 0.4);

function curvePath(points: readonly number[]): string {
  let d = `M${points[0] ?? 0} ${points[1] ?? 0}`;
  for (let i = 2; i < points.length; i += 4) {
    d += ` Q${points[i] ?? 0} ${points[i + 1] ?? 0} ${points[i + 2] ?? 0} ${points[i + 3] ?? 0}`;
  }
  return d;
}

function Part({ part, colour, grow }: { part: ShapePart; colour: string; grow: number }) {
  if (part.kind === 'dot') {
    return <circle cx={part.at[0]} cy={part.at[1]} r={part.radius + grow / 2} fill={colour} />;
  }
  const d =
    part.kind === 'line'
      ? `M${part.from[0]} ${part.from[1]} L${part.to[0]} ${part.to[1]}`
      : curvePath(part.points);
  return <path d={d} fill="none" stroke={colour} strokeWidth={part.width + grow} />;
}

type MicrobeProps = {
  shape: number;
  x: number;
  y: number;
  angle: number;
  scale: number;
  fill: string;
  outline: string;
  opacity?: number;
};

export function Microbe({ shape, x, y, angle, scale, fill, outline, opacity = 1 }: MicrobeProps) {
  const parts = microbeShapes[shape % microbeShapes.length] ?? [];
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}
      opacity={opacity}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {parts.map((part) => (
        <Part key={`o${JSON.stringify(part)}`} part={part} colour={outline} grow={OUTLINE} />
      ))}
      {parts.map((part) => (
        <Part key={`f${JSON.stringify(part)}`} part={part} colour={fill} grow={0} />
      ))}
      <circle cx={-1.5} cy={-1.6} r={1.3} fill={highlight} />
    </g>
  );
}
