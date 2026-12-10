import { View } from 'react-native';
import { useTheme } from '../../theme';
import { radius, swatchShine, withAlpha } from '../../tokens';

export type FoodColourDotProps = {
  colour: string;
  diameter?: number;
  ring?: boolean;
};

const DOT = 16;
const RING = 2.5;
const SHINE = { left: 3.5, top: 3, width: 5, height: 4 } as const;
const SHADOW_OPACITY = 0.22;

export function FoodColourDot({ colour, diameter = DOT, ring = true }: FoodColourDotProps) {
  const theme = useTheme();
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{
        width: diameter,
        height: diameter,
        borderRadius: radius.full,
        backgroundColor: colour,
        boxShadow: [
          ...(ring
            ? [
                {
                  offsetX: 0,
                  offsetY: 0,
                  blurRadius: 0,
                  spreadDistance: RING,
                  color: theme.color.surfaceRaised,
                },
              ]
            : []),
          {
            offsetX: 0,
            offsetY: 2,
            blurRadius: 5,
            color: withAlpha(theme.color.ink, SHADOW_OPACITY),
          },
        ],
      }}
    >
      <View
        style={{
          position: 'absolute',
          ...SHINE,
          borderRadius: radius.full,
          backgroundColor: swatchShine,
        }}
      />
    </View>
  );
}
