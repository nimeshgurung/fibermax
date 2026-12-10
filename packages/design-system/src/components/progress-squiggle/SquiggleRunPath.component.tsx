import Animated, { useAnimatedProps } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { Path } from 'react-native-svg';
import { squiggleShape } from './progress-squiggle.constants';
import { runDashOffset } from './progress-squiggle.utils';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const VISIBLE_FROM = 0.5;

type SquiggleRunPathProps = {
  path: string;
  length: number;
  end: number;
  colour: string;
  filled: SharedValue<number>;
};

export function SquiggleRunPath({ path, length, end, colour, filled }: SquiggleRunPathProps) {
  const animatedProps = useAnimatedProps(() => {
    const offset = runDashOffset(filled.get(), end, length);
    return { strokeDashoffset: offset, strokeOpacity: length - offset > VISIBLE_FROM ? 1 : 0 };
  });
  return (
    <AnimatedPath
      d={path}
      fill="none"
      stroke={colour}
      strokeWidth={squiggleShape.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={[length, length]}
      animatedProps={animatedProps}
    />
  );
}
