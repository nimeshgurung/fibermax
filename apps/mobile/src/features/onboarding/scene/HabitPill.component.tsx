import type { Tweak } from '@fibermax/api-contract';
import { Text, fixedColors, mix, timingConfig, useTheme, withAlpha } from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { TweakTile } from './TweakTile.component';
import { useScene } from './scene.context';
import { useCardColor } from './useChipColor.hook';
import { useReveal } from './useReveal.hook';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const PILL_IN = { fadeIn: 300, moveIn: 600, easing: 'bounce', out: 0 } as const;
const PILL = {
  height: 52,
  pad: 9,
  gap: 10,
  shadowY: 6,
  shadowBlur: 16,
  shadowAlpha: 0.09,
} as const;
const LOCK = { height: 28, mark: 19, dash: 20, deep: 0.72 } as const;

function useLock(locked: boolean) {
  const { still } = useScene();
  const lock = useSharedValue(0);
  const tick = useSharedValue(0);
  const thump = useSharedValue(1);
  useEffect(() => {
    if (!locked) return;
    const pop = timingConfig(500, { easing: 'popStrong', reduceMotion: still });
    lock.set(withTiming(1, pop));
    tick.set(
      withDelay(
        120,
        withTiming(1, timingConfig(350, { easing: 'cssEaseOut', reduceMotion: still })),
      ),
    );
    thump.set(
      withSequence(
        withTiming(1.04, timingConfig(200, { easing: 'snap', reduceMotion: still })),
        withTiming(1, timingConfig(300, { easing: 'snap', reduceMotion: still })),
      ),
    );
  }, [lock, locked, still, thump, tick]);
  return { lock, tick, thump };
}

type Motion = ReturnType<typeof useLock>;

function LockBadge({ lock, tick }: Pick<Motion, 'lock' | 'tick'>) {
  const { color } = useTheme();
  const lockStyle = useAnimatedStyle(() => ({
    opacity: Math.min(1, lock.get()),
    transform: [{ scale: 0.5 + 0.5 * lock.get() }],
  }));
  const tickProps = useAnimatedProps(() => ({ strokeDashoffset: LOCK.dash * (1 - tick.get()) }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          right: 0,
          height: LOCK.height,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 4,
          paddingLeft: 4,
          paddingRight: 10,
          borderRadius: LOCK.height / 2,
          backgroundColor: mix(color.text, color.deep, LOCK.deep),
        },
        lockStyle,
      ]}
    >
      <Svg width={LOCK.mark} height={LOCK.mark} viewBox="0 0 20 20">
        <Circle cx={10} cy={10} r={10} fill={fixedColors.white} fillOpacity={0.22} />
        <AnimatedPath
          d="M5.6 10.4l3 3 5.8-6.6"
          fill="none"
          stroke={fixedColors.white}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={LOCK.dash}
          animatedProps={tickProps}
        />
      </Svg>
      <Text variant="habitLock" ink={fixedColors.white}>
        Habit
      </Text>
    </Animated.View>
  );
}

type HabitPillProps = { tweak: Tweak; index: number; shown: boolean; locked: boolean };

export function HabitPill({ tweak, index, shown, locked }: HabitPillProps) {
  const { color } = useTheme();
  const ink = useCardColor(tweak);
  const { fade, move } = useReveal(shown, { ...PILL_IN, delay: index * 110 });
  const { lock, tick, thump } = useLock(locked);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [
      { translateY: 10 * (1 - move.get()) },
      { scale: (0.94 + 0.06 * move.get()) * thump.get() },
    ],
  }));
  const gramsStyle = useAnimatedStyle(() => ({
    opacity: 1 - lock.get(),
    transform: [{ scale: 1 - 0.4 * lock.get() }],
  }));

  return (
    <Animated.View
      style={[
        {
          height: PILL.height,
          flexDirection: 'row',
          alignItems: 'center',
          gap: PILL.gap,
          paddingHorizontal: PILL.pad,
          borderRadius: PILL.height / 2,
          backgroundColor: color.surfaceRaised,
          boxShadow: [
            {
              offsetX: 0,
              offsetY: PILL.shadowY,
              blurRadius: PILL.shadowBlur,
              color: withAlpha(color.text, PILL.shadowAlpha),
            },
          ],
        },
        pillStyle,
      ]}
    >
      <TweakTile tweak={tweak} size="habit" />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="habitTitle" color="text" numberOfLines={1}>
          {tweak.title}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end', justifyContent: 'center' }}>
        <Animated.View style={[{ paddingRight: 6 }, gramsStyle]}>
          <Text variant="habitGrams" ink={ink}>{`+${tweak.grams} g`}</Text>
        </Animated.View>
        <LockBadge lock={lock} tick={tick} />
      </View>
    </Animated.View>
  );
}
