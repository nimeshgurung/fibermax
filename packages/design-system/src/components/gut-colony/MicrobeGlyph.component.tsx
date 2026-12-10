import { View } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { useTheme } from '../../theme';
import { fixedColors, hsl } from '../../tokens';
import { microbeLook } from './gut-colony.constants';
import { microbeHighlight, microbeStrokes } from './microbe-strokes.utils';
import type { MicrobeStroke } from './microbe-strokes.utils';

type MicrobeGlyphProps = {
  kind: number;
  size?: number;
  plain?: boolean;
};

const GLYPH = 22;
const CORNER = 8;
const TURN_DEGREES = (-0.5 * 180) / Math.PI;
const GLYPH_SCALE = 0.62;
const NON_PLANT = { fill: [5, 74], line: [6, 46] } as const;
const FULL_SATURATION = 90;
const LINE_SATURATION = 0.9;
const LINE_LIGHTNESS = 0.42;

function strokePath(stroke: Exclude<MicrobeStroke, { kind: 'dot' }>): string {
  const [x1 = 0, y1 = 0, ...rest] = stroke.points;
  if (stroke.kind === 'line') return `M${x1} ${y1}L${rest[0] ?? 0} ${rest[1] ?? 0}`;
  let d = `M${x1} ${y1}`;
  for (let index = 0; index + 3 < rest.length; index += 4) {
    d += `Q${rest[index]} ${rest[index + 1]} ${rest[index + 2]} ${rest[index + 3]}`;
  }
  return d;
}

function strokeKey(stroke: MicrobeStroke): string {
  return stroke.kind === 'dot'
    ? `dot${stroke.x},${stroke.y}`
    : `${stroke.kind}${stroke.points.join(',')}`;
}

function Strokes({
  strokes,
  colour,
  grow,
}: {
  strokes: readonly MicrobeStroke[];
  colour: string;
  grow: number;
}) {
  return strokes.map((stroke) =>
    stroke.kind === 'dot' ? (
      <Circle
        key={strokeKey(stroke)}
        cx={stroke.x}
        cy={stroke.y}
        r={stroke.radius + grow / 2}
        fill={colour}
      />
    ) : (
      <Path
        key={strokeKey(stroke)}
        d={strokePath(stroke)}
        fill="none"
        stroke={colour}
        strokeWidth={stroke.width + grow}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  );
}

export function MicrobeGlyph({ kind, size = GLYPH, plain = false }: MicrobeGlyphProps) {
  const { palette, color } = useTheme();
  const family = kind < 0 ? undefined : palette.families[kind % palette.families.length];
  const [shift = 0, scale = 1, lightness = 0] = family ?? [];
  const saturation = FULL_SATURATION * scale;
  const fill = family
    ? hsl(palette.hue + shift, saturation, lightness)
    : hsl(palette.hue, ...NON_PLANT.fill);
  const line = family
    ? hsl(palette.hue + shift, saturation * LINE_SATURATION, lightness * LINE_LIGHTNESS)
    : hsl(palette.hue, ...NON_PLANT.line);
  const strokes = microbeStrokes(kind < 0 ? 0 : kind % 10, 1);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: CORNER,
        backgroundColor: plain ? undefined : color.surface,
      }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width={size} height={size} viewBox={`0 0 ${GLYPH} ${GLYPH}`}>
        <G
          transform={`translate(${GLYPH / 2} ${GLYPH / 2}) rotate(${TURN_DEGREES}) scale(${GLYPH_SCALE})`}
        >
          <Strokes strokes={strokes} colour={line} grow={microbeLook.outlineGrowth} />
          <Strokes strokes={strokes} colour={fill} grow={0} />
          <Circle
            cx={microbeHighlight.x}
            cy={microbeHighlight.y}
            r={microbeHighlight.radius}
            fill={fixedColors.white}
            opacity={microbeLook.highlightAlpha}
          />
        </G>
      </Svg>
    </View>
  );
}
