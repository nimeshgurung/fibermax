import { useId } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

export type GradientStop = { offset: number; colour: string; opacity?: number };

type VerticalGradientProps = {
  stops: readonly GradientStop[];
  style?: StyleProp<ViewStyle>;
};

const FILL = '100%';
const NOT_ID_SAFE = /[^a-zA-Z0-9_-]/g;

export function VerticalGradient({ stops, style }: VerticalGradientProps) {
  const id = `vertical-gradient-${useId().replace(NOT_ID_SAFE, '')}`;
  return (
    <Svg style={style} width={FILL} height={FILL} pointerEvents="none">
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
      <Rect width={FILL} height={FILL} fill={`url(#${id})`} />
    </Svg>
  );
}
