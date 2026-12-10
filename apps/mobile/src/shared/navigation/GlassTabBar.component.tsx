import { timingConfig } from '@fibermax/design-system';
import type { IconName } from '@fibermax/design-system';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { GlassBackdrop } from './GlassBackdrop.component';
import { GlassTab } from './GlassTab.component';
import { glassPill } from './glass.styles';
import { useMoodInk } from './useMoodInk.hook';

type GlassTabItem = { key: string; label: string; icon: IconName };

type GlassTabBarProps = {
  items: readonly GlassTabItem[];
  selectedKey: string;
  onSelect: (key: string) => void;
};

const WIDTH = 282;
const HEIGHT = 62;
const PAD = 5;
const PILL_HEIGHT = 52;
const SLIDE_MS = 500;
const SLOT = (WIDTH - PAD * 2) / 3;

export function GlassTabBar({ items, selectedKey, onSelect }: GlassTabBarProps) {
  const ink = useMoodInk();
  const index = Math.max(
    0,
    items.findIndex((item) => item.key === selectedKey),
  );
  const at = useSharedValue(index);
  useEffect(() => {
    at.set(withTiming(index, timingConfig(SLIDE_MS, { easing: 'sheet' })));
  }, [at, index]);
  const pillStyle = useAnimatedStyle(() => ({ transform: [{ translateX: at.get() * SLOT }] }));
  return (
    <View accessibilityRole="tablist" style={styles.bar}>
      <GlassBackdrop ink={ink.ink} round={HEIGHT / 2} />
      <Animated.View style={[styles.pill, glassPill(ink.ink), pillStyle]} />
      {items.map(({ key, label, icon }) => (
        <GlassTab
          key={key}
          label={label}
          icon={icon}
          selected={key === selectedKey}
          onPress={() => {
            onSelect(key);
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    width: WIDTH,
    height: HEIGHT,
    alignSelf: 'center',
    flexDirection: 'row',
    padding: PAD,
    borderRadius: HEIGHT / 2,
  },
  pill: {
    position: 'absolute',
    left: PAD,
    top: PAD,
    width: SLOT,
    height: PILL_HEIGHT,
    borderRadius: PILL_HEIGHT / 2,
  },
});
