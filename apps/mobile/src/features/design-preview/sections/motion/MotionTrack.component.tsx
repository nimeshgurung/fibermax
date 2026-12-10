import { Text, radius, space, useTheme } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';

const DOT = 16;
const TRAVEL_SHARE = 0.8;

type MotionTrackProps = {
  label: string;
  detail: string;
  progress: SharedValue<number>;
};

export function MotionTrack({ label, detail, progress }: MotionTrackProps) {
  const { color } = useTheme();
  const [width, setWidth] = useState(0);
  const travel = Math.max(0, width * TRAVEL_SHARE - DOT);
  const dotStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: progress.get() * travel }],
  }));
  return (
    <View style={{ gap: space.xxs }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text variant="subheadline">{label}</Text>
        <Text variant="footnote" color="textMuted">
          {detail}
        </Text>
      </View>
      <View
        onLayout={(event) => {
          setWidth(event.nativeEvent.layout.width);
        }}
        style={{
          height: DOT + space.sm,
          justifyContent: 'center',
          paddingHorizontal: space.xxs,
          borderRadius: radius.full,
          backgroundColor: color.surfaceVariant,
        }}
      >
        <View
          style={{
            position: 'absolute',
            left: space.xxs + travel,
            width: DOT,
            height: DOT,
            borderRadius: DOT / 2,
            borderWidth: 2,
            borderColor: color.outline,
          }}
        />
        <Animated.View
          style={[
            {
              width: DOT,
              height: DOT,
              borderRadius: DOT / 2,
              backgroundColor: color.primaryStrong,
            },
            dotStyle,
          ]}
        />
      </View>
    </View>
  );
}
