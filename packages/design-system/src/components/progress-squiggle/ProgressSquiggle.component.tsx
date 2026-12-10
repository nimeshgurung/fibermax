import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { useTheme } from '../../theme';
import { foodSwatch } from '../food-fibre';
import type { FibreEntry } from '../food-fibre';
import { fibreValueText } from '../food-fibre';
import { squiggleShape } from './progress-squiggle.constants';
import { fillRatio, squiggleGeometry, squiggleRuns } from './progress-squiggle.utils';
import { SquiggleRunPath } from './SquiggleRunPath.component';

type ProgressSquiggleProps = {
  grams: number;
  goal: number;
  eatenInOrder?: readonly FibreEntry[];
  accessibilityLabel?: string;
};

function useFillRatio(target: number) {
  const reduceMotion = usePrefersReducedMotion();
  const filled = useSharedValue(target);
  useEffect(() => {
    filled.set(withTiming(target, timingConfig('long', { easing: 'settle', reduceMotion })));
  }, [filled, reduceMotion, target]);
  return filled;
}

export function ProgressSquiggle({
  grams,
  goal,
  eatenInOrder,
  accessibilityLabel = 'Fibre progress',
}: ProgressSquiggleProps) {
  const theme = useTheme();
  const [width, setWidth] = useState(0);
  const geometry = useMemo(() => squiggleGeometry(width, squiggleShape), [width]);
  const filled = useFillRatio(fillRatio(grams, goal));
  const runs = useMemo(
    () =>
      eatenInOrder
        ? squiggleRuns(eatenInOrder, goal).map((run) => ({
            ...run,
            colour: foodSwatch(theme.family, run.family).chip,
          }))
        : [{ key: 'all', end: 1, colour: theme.color.deep }],
    [eatenInOrder, goal, theme.color.deep, theme.family],
  );

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{
        min: 0,
        max: goal,
        now: Math.min(goal, Math.round(grams)),
        text: fibreValueText(grams, goal),
      }}
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
      }}
      style={{ height: squiggleShape.height }}
    >
      {geometry.length > 0 ? (
        <Svg width={width} height={squiggleShape.height}>
          <Path
            d={geometry.path}
            fill="none"
            stroke={theme.color.surfaceVariant}
            strokeWidth={squiggleShape.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[...runs].reverse().map((run) => (
            <SquiggleRunPath
              key={run.key}
              path={geometry.path}
              length={geometry.length}
              end={run.end}
              colour={run.colour}
              filled={filled}
            />
          ))}
        </Svg>
      ) : null}
    </View>
  );
}
