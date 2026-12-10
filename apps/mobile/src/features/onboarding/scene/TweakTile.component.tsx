import type { Tweak } from '@fibermax/api-contract';
import { MicrobeGlyph, fixedColors, mix, useTheme, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import Svg, { Circle, Defs, Path, RadialGradient, Stop } from 'react-native-svg';
import { kindChipColour, plantColour, tweakKind } from '../food-kinds.utils';
import { squirclePath } from './squircle.utils';

const TILE_TINT = 0.15;
const DOT_LIGHT = 0.55;
const DOT_SHADOW_ALPHA = 0.18;

const tileSizes = {
  full: { tile: 48, glyph: 36, corner: 15, dot: 18, right: -4, bottom: -4, ring: 2.5, blur: 3 },
  mini: { tile: 31, glyph: 22, corner: 0, dot: 12, right: -3, bottom: -2, ring: 2, blur: 2 },
  habit: { tile: 34, glyph: 24, corner: 0, dot: 13, right: -3, bottom: -2, ring: 2, blur: 2 },
} as const;

type TileSize = keyof typeof tileSizes;

function PlantDot({ colour, size }: { colour: string; size: TileSize }) {
  const { dot, right, bottom, ring, blur } = tileSizes[size];
  const outer = dot + ring * 2;
  const gradientId = `dot-${size}-${colour.slice(1)}`;
  return (
    <View
      style={{
        position: 'absolute',
        right: right - ring,
        bottom: bottom - ring,
        width: outer,
        height: outer,
        borderRadius: outer / 2,
        backgroundColor: fixedColors.white,
        boxShadow: [
          {
            offsetX: 0,
            offsetY: 1,
            blurRadius: blur,
            color: withAlpha(fixedColors.black, DOT_SHADOW_ALPHA),
          },
        ],
      }}
    >
      <Svg width={dot} height={dot} style={{ position: 'absolute', left: ring, top: ring }}>
        <Defs>
          <RadialGradient id={gradientId} cx="34%" cy="30%" r="96.2%" fx="34%" fy="30%">
            <Stop offset="0.18" stopColor={mix(fixedColors.white, colour, DOT_LIGHT)} />
            <Stop offset="0.52" stopColor={colour} />
          </RadialGradient>
        </Defs>
        <Circle cx={dot / 2} cy={dot / 2} r={dot / 2} fill={`url(#${gradientId})`} />
      </Svg>
    </View>
  );
}

export function TweakTile({ tweak, size }: { tweak: Tweak; size: TileSize }) {
  const { palette } = useTheme();
  const kind = tweakKind(tweak);
  const { tile, glyph, corner } = tileSizes[size];
  const tint = mix(fixedColors.white, kindChipColour(palette, kind), TILE_TINT);
  return (
    <View style={{ width: tile, height: tile }}>
      <Svg width={tile} height={tile} style={{ position: 'absolute', left: 0, top: 0 }}>
        {corner > 0 ? (
          <Path d={squirclePath(tile, tile, corner)} fill={tint} />
        ) : (
          <Circle cx={tile / 2} cy={tile / 2} r={tile / 2} fill={tint} />
        )}
      </Svg>
      <View
        style={{
          position: 'absolute',
          left: (tile - glyph) / 2,
          top: (tile - glyph) / 2,
        }}
      >
        <MicrobeGlyph kind={kind} size={glyph} plain />
      </View>
      <PlantDot colour={plantColour(palette, kind)} size={size} />
    </View>
  );
}
