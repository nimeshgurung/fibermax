import { usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { useFedColors } from './useFedColors.hook';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const WAVE = { step: 12, rise: 7.7, stroke: 5, height: 14, length: 14.756, start: 3 } as const;
const FILL_MS = 220;
const SHOWN_FROM = 0.5;

function wavePath(waves: number) {
  const first = `M${WAVE.start},${WAVE.height / 2} q${WAVE.step / 2},-${WAVE.rise} ${WAVE.step},0`;
  return first + ` t${WAVE.step},0`.repeat(waves - 1);
}

export function AnswerLine({ ratio }: { ratio: number }) {
  const fed = useFedColors();
  const reduceMotion = usePrefersReducedMotion();
  const [width, setWidth] = useState(0);
  const waves = Math.max(1, Math.floor((width - WAVE.start * 2) / WAVE.step));
  const length = waves * WAVE.length;
  const target = Math.min(1, Math.max(0, ratio)) * length;
  const shown = useSharedValue(target);
  useEffect(() => {
    shown.set(reduceMotion ? target : withTiming(target, { duration: FILL_MS }));
  }, [reduceMotion, shown, target]);
  const animatedProps = useAnimatedProps(() => ({
    strokeDasharray: [shown.get(), length * 2],
    strokeOpacity: shown.get() > SHOWN_FROM ? 1 : 0,
  }));
  const path = wavePath(waves);
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
      }}
      style={{ height: WAVE.height }}
    >
      {width > 0 ? (
        <Svg width={width} height={WAVE.height}>
          <Defs>
            <LinearGradient id="onboarding-answer-line" x1="0" y1="0" x2="1" y2="0">
              <Stop offset={0} stopColor={fed.brand} />
              <Stop offset={1} stopColor={fed.deep} />
            </LinearGradient>
          </Defs>
          <Path
            d={path}
            fill="none"
            stroke={fed.soft}
            strokeWidth={WAVE.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <AnimatedPath
            d={path}
            fill="none"
            stroke="url(#onboarding-answer-line)"
            strokeWidth={WAVE.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            animatedProps={animatedProps}
          />
        </Svg>
      ) : null}
    </View>
  );
}
