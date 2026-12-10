import { TabBar, timingConfig, useTheme } from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View, useWindowDimensions } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useScene } from './scene.context';
import { useReveal } from './useReveal.hook';

const ITEMS = [
  { key: 'today', label: 'Today', icon: 'calendar' },
  { key: 'plan', label: 'Plan', icon: 'vine' },
  { key: 'collections', label: 'Collections', icon: 'jar' },
] as const;

const BAR_IN = { fadeIn: 300, moveIn: 500, easing: 'sheet', out: 300 } as const;
const BADGE = { size: 10, ring: 2, dx: 7, dy: -13 } as const;
const PLAN_ICON_RISE = 6;
const BAR_LIFT = 24;
const BAR_DROP = 1.3;

function Badge({ x, y }: { x: number; y: number }) {
  const { color } = useTheme();
  const { look, still } = useScene();
  const pop = useSharedValue(0);
  useEffect(() => {
    pop.set(
      withTiming(look.badge ? 1 : 0, timingConfig(420, { easing: 'springy', reduceMotion: still })),
    );
  }, [look.badge, pop, still]);
  const style = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pop.get(), [0, 0.55, 1], [0, 1.35, 1]) }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: x + BADGE.dx - BADGE.size / 2,
          top: y + BADGE.dy - BADGE.size / 2,
          width: BADGE.size,
          height: BADGE.size,
          borderRadius: BADGE.size / 2,
          borderWidth: BADGE.ring,
          borderColor: color.surfaceRaised,
          backgroundColor: color.deep,
        },
        style,
      ]}
    />
  );
}

export function HandoffBar() {
  const { look, notePlanTab } = useScene();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const on = look.handoff !== 'none';
  const { fade, move } = useReveal(on, BAR_IN);
  const barHeight = useSharedValue(0);
  const [plan, setPlan] = useState<{ x: number; y: number } | null>(null);
  const style = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ translateY: BAR_DROP * barHeight.get() * (1 - move.get()) }],
  }));

  return (
    <View pointerEvents="none" style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <Animated.View
        onLayout={({ nativeEvent }) => {
          const { y, height } = nativeEvent.layout;
          barHeight.set(height);
          const centre = { x: width / 2, y: y + (height - BAR_LIFT) / 2 - PLAN_ICON_RISE };
          notePlanTab(centre);
          setPlan(centre);
        }}
        style={[{ position: 'absolute', left: 0, right: 0, bottom: 0 }, style]}
      >
        <TabBar
          items={ITEMS}
          selectedKey="today"
          bottomInset={insets.bottom}
          onSelect={() => undefined}
        />
      </Animated.View>
      {plan ? <Badge x={plan.x} y={plan.y} /> : null}
    </View>
  );
}
