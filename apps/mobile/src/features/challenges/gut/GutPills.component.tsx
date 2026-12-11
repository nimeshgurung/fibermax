import { Text, radius, withAlpha } from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { KindTile } from '../kit/KindTile.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { gutLayout } from './gut.motion';
import type { GutPill } from './useGutPills.hook';

function Pill({ pill, place }: { pill: GutPill; place: number }) {
  const ink = useChallengeInk();
  const y = useSharedValue(26);
  const fade = useSharedValue(0);
  useEffect(() => {
    const spring = { duration: 450 };
    y.set(withTiming(-place * gutLayout.pillStep, spring));
    fade.set(withTiming(place > 2 ? 0 : 1 - place * 0.3, spring));
  }, [fade, place, y]);
  const style = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ translateY: y.get() }],
  }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: 0,
          bottom: 0,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          maxWidth: 300,
          paddingVertical: 5,
          paddingLeft: 5,
          paddingRight: 13,
          borderRadius: radius.full,
          backgroundColor: pill.me ? ink.white : withAlpha(ink.white, 0.78),
          boxShadow: pill.me
            ? [
                { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 2, color: ink.deep },
                { offsetX: 0, offsetY: 6, blurRadius: 16, color: withAlpha(ink.deep, 0.24) },
              ]
            : [{ offsetX: 0, offsetY: 6, blurRadius: 16, color: ink.shadow(0.1) }],
        },
        style,
      ]}
    >
      <KindTile kind={pill.kind} size={30} />
      <Text variant="subheadline" size={13.5} leading={16} numberOfLines={1}>
        <Text variant="subheadline" emphasized size={13.5} leading={16}>
          {pill.who}
        </Text>
        {pill.text}
      </Text>
    </Animated.View>
  );
}

export function GutPills({ pills, top }: { pills: readonly GutPill[]; top: number }) {
  return (
    <View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={{ position: 'absolute', left: 16, top, width: 300, height: gutLayout.feedHeight }}
    >
      {pills.map((pill, place) => (
        <Pill key={pill.id} pill={pill} place={place} />
      ))}
    </View>
  );
}
