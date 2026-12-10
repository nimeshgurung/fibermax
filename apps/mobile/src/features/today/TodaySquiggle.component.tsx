import Animated, { useAnimatedProps } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { useSceneInk } from './useSceneInk.hook';

type TodaySquiggleProps = {
  shown: SharedValue<number>;
  goal: number;
};

const AnimatedPath = Animated.createAnimatedComponent(Path);
const WAVES = 24;
const WAVE_PATH = `M5,11 q7,-9 14,0${' t14,0'.repeat(WAVES - 1)}`;
const VIEW_WIDTH = 346;
const VIEW_HEIGHT = 22;
const STROKE = 9;
const PATH_LENGTH = 413.4;
const GAP = 900;
const VISIBLE_FROM = 0.004;
const GRADIENT_ID = 'today-squiggle-fill';

export function TodaySquiggle({ shown, goal }: TodaySquiggleProps) {
  const ink = useSceneInk();
  const fillProps = useAnimatedProps(() => {
    const share = Math.min(1, Math.max(0, shown.get() / Math.max(1, goal)));
    return {
      strokeDasharray: [share * PATH_LENGTH, GAP],
      strokeOpacity: share > VISIBLE_FROM ? 1 : 0,
    };
  });

  return (
    <Svg
      width="100%"
      height={VIEW_HEIGHT}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      style={{ overflow: 'visible' }}
      aria-hidden
    >
      <Defs>
        <LinearGradient id={GRADIENT_ID} x1="0" y1="0" x2="1" y2="0">
          <Stop offset={0} stopColor={ink.brand} />
          <Stop offset={1} stopColor={ink.deep} />
        </LinearGradient>
      </Defs>
      <Path
        d={WAVE_PATH}
        fill="none"
        stroke={ink.soft}
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <AnimatedPath
        d={WAVE_PATH}
        fill="none"
        stroke={`url(#${GRADIENT_ID})`}
        strokeWidth={STROKE}
        strokeLinecap="round"
        strokeLinejoin="round"
        animatedProps={fillProps}
      />
    </Svg>
  );
}
