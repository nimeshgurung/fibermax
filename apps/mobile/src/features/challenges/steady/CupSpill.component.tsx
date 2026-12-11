import { Text, radius, timingConfig, usePrefersReducedMotion } from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import type { PopStyle } from '../kit/usePop.hook';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { Strike } from './Strike.component';
import { cupMotion, cupSize } from './steady.motion';

function Drop({ side, delay }: { side: 'left' | 'right'; delay: number }) {
  const ink = useChallengeInk();
  const reduceMotion = usePrefersReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (reduceMotion) return undefined;
    t.set(
      withDelay(
        delay,
        withRepeat(withTiming(1, timingConfig(cupMotion.drip, { easing: 'cssEaseIn' })), -1),
      ),
    );
    return () => {
      cancelAnimation(t);
    };
  }, [delay, reduceMotion, t]);
  const style = useAnimatedStyle(() => {
    const at = t.get();
    const shown = at < 0.15 ? at / 0.15 : 1 - (at - 0.15) / 0.85;
    return {
      opacity: Math.max(0, shown) * 0.95,
      transform: [
        { translateY: at * cupMotion.dripFall },
        { scale: 0.5 + Math.min(1, at / 0.15) * 0.5 },
      ],
    };
  });
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          top: 0,
          [side]: -6,
          width: 7,
          height: 9,
          borderRadius: 4,
          backgroundColor: ink.brandWash,
        },
        style,
      ]}
    />
  );
}

export function CupSpill({ extra, pop }: { extra: number; pop: PopStyle }) {
  const ink = useChallengeInk();
  return (
    <>
      <View
        style={{
          position: 'absolute',
          zIndex: 3,
          bottom: cupSize.height + 6,
          left: (cupSize.width - cupSize.label) / 2,
          width: cupSize.label,
          alignItems: 'center',
        }}
      >
        <Animated.View
          style={[
            {
              paddingVertical: 3,
              paddingHorizontal: 6,
              borderRadius: radius.full,
              backgroundColor: ink.white,
              borderWidth: 1.5,
              borderColor: ink.theme.color.outline,
            },
            pop,
          ]}
        >
          <Text
            variant="caption2"
            color="textMuted"
            emphasized
            size={10.5}
            leading={12}
            numberOfLines={1}
          >
            {`+${extra} g`}
          </Text>
          <Strike />
        </Animated.View>
      </View>
      <Drop side="left" delay={0} />
      <Drop side="right" delay={cupMotion.dripDelay} />
    </>
  );
}
