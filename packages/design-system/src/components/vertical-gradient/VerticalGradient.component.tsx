import { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

export type GradientStop = { offset: number; colour: string; opacity?: number };

type VerticalGradientProps = {
  stops: readonly GradientStop[];
  style?: StyleProp<ViewStyle>;
};

const NOT_ID_SAFE = /[^a-zA-Z0-9_-]/g;

export function VerticalGradient({ stops, style }: VerticalGradientProps) {
  const id = `vertical-gradient-${useId().replace(NOT_ID_SAFE, '')}`;
  return (
    <View style={style} pointerEvents="none">
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            {stops.map((stop) => (
              <Stop
                key={stop.offset}
                offset={stop.offset}
                stopColor={stop.colour}
                stopOpacity={stop.opacity ?? 1}
              />
            ))}
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
