import { useEffect, useId } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { useTheme } from '../../theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export type WaveTrackProps = {
  ratio: number;
  fill?: string;
  accessibilityLabel: string;
};

const VIEW = { width: 346, height: 22 } as const;
const STROKE = 9;
const WAVES = 24;
const PATH = `M5,11 q7,-9 14,0${' t14,0'.repeat(WAVES - 1)}`;
const WAVE_LENGTH = 17.2257;
const PATH_LENGTH = WAVE_LENGTH * WAVES;
const DASH_GAP = PATH_LENGTH * 2;
const SHOWN_FROM = 0.004;
const NOT_ID_SAFE = /[^a-zA-Z0-9_-]/g;

export function WaveTrack({ ratio, fill, accessibilityLabel }: WaveTrackProps) {
  const { color } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const gradientId = `wave-track-${useId().replace(NOT_ID_SAFE, '')}`;
  const target = Math.min(1, Math.max(0, ratio));
  const shown = useSharedValue(target);
  useEffect(() => {
    shown.set(withTiming(target, timingConfig('fill', { easing: 'fill', reduceMotion })));
  }, [reduceMotion, shown, target]);
  const animatedProps = useAnimatedProps(() => ({
    strokeDasharray: [shown.get() * PATH_LENGTH, DASH_GAP],
    strokeOpacity: shown.get() > SHOWN_FROM ? 1 : 0,
  }));
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      style={{ height: VIEW.height }}
    >
      <Svg width="100%" height={VIEW.height} viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}>
        <Defs>
          <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
            <Stop offset={0} stopColor={color.brand} />
            <Stop offset={1} stopColor={color.deep} />
          </LinearGradient>
        </Defs>
        <Path
          d={PATH}
          fill="none"
          stroke={color.soft}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <AnimatedPath
          d={PATH}
          fill="none"
          stroke={fill ?? `url(#${gradientId})`}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          animatedProps={animatedProps}
        />
      </Svg>
    </View>
  );
}
