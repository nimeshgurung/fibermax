import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { cornerCurve, radius, space } from '../../tokens';
import { FoodColourDot } from './FoodColourDot.component';
import { MicrobeGlyph } from '../gut-colony';

export type GlyphTileProps = {
  kind: number | null;
  size: number;
  glyphSize: number;
  background: string;
  shape?: 'squircle' | 'circle';
  foodColour?: string | null;
  dotOffset?: number;
  dotSize?: number;
  dimmed?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

const SQUIRCLE_SHARE = 0.31;
const DIMMED_OPACITY = 0.2;

export function GlyphTile({
  kind,
  size,
  glyphSize,
  background,
  shape = 'squircle',
  foodColour,
  dotOffset = -4,
  dotSize,
  dimmed = false,
  style,
  children,
}: GlyphTileProps) {
  return (
    <View style={{ width: size, height: size }}>
      <View
        style={[
          {
            width: size,
            height: size,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: shape === 'circle' ? radius.full : Math.round(size * SQUIRCLE_SHARE),
            borderCurve: cornerCurve,
            backgroundColor: background,
          },
          style,
        ]}
      >
        <View style={dimmed ? { opacity: DIMMED_OPACITY, filter: [{ grayscale: 1 }] } : undefined}>
          <MicrobeGlyph kind={kind ?? -1} size={glyphSize} plain />
        </View>
        {children}
      </View>
      {foodColour ? (
        <View style={{ position: 'absolute', right: dotOffset, bottom: dotOffset }}>
          <FoodColourDot colour={foodColour} diameter={dotSize} />
        </View>
      ) : null}
    </View>
  );
}

export function NewBadge({ right = space.xxxs }: { right?: number }) {
  const theme = useTheme();
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        zIndex: 1,
        right,
        top: -space.xs,
        paddingVertical: space.xxs,
        paddingHorizontal: 7,
        borderRadius: radius.full,
        backgroundColor: theme.color.deep,
        boxShadow: [
          {
            offsetX: 0,
            offsetY: 0,
            blurRadius: 0,
            spreadDistance: 2,
            color: theme.color.surfaceRaised,
          },
        ],
      }}
    >
      <Text variant="caption2" ink={theme.color.onPrimaryStrong} emphasized size={10} leading={10}>
        New
      </Text>
    </View>
  );
}
