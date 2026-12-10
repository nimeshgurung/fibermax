import { Text, radius, useTheme, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import type { SlotFill } from './collections.types';

const BOX = 56;
const RING_RADIUS = 25;
const STROKE = 3;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function SlotRing({ fill, hue, number }: { fill: SlotFill; hue: string; number: string }) {
  const { color } = useTheme();
  return (
    <>
      <View
        pointerEvents="none"
        style={{ position: 'absolute', left: -2, top: -2, transform: [{ rotate: '-90deg' }] }}
      >
        <Svg width={BOX} height={BOX} viewBox={`0 0 ${BOX} ${BOX}`}>
          <Circle
            cx={28}
            cy={28}
            r={RING_RADIUS}
            fill="none"
            stroke={withAlpha(color.ink, 0.1)}
            strokeWidth={STROKE}
          />
          {fill.count ? (
            <Circle
              cx={28}
              cy={28}
              r={RING_RADIUS}
              fill="none"
              stroke={hue}
              strokeWidth={STROKE}
              strokeLinecap="round"
              strokeDasharray={[(CIRCUMFERENCE * fill.count) / fill.need, CIRCUMFERENCE]}
            />
          ) : null}
        </Svg>
      </View>
      {fill.count ? (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            right: -8,
            top: -6,
            paddingVertical: 3,
            paddingHorizontal: 6,
            borderRadius: radius.full,
            backgroundColor: color.surfaceRaised,
            boxShadow: [
              { offsetX: 0, offsetY: 1, blurRadius: 4, color: withAlpha(color.ink, 0.18) },
            ],
          }}
        >
          <Text variant="caption2" emphasized ink={number} size={10.5} leading={10.5}>
            {`${fill.count}/${fill.need}`}
          </Text>
        </View>
      ) : null}
    </>
  );
}
