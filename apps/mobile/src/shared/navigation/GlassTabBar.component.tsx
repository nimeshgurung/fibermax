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

const WIDTH = { 3: 282, 4: 346 } as Readonly<Record<number, number>>;
const HEIGHT = 62;
const PAD = 5;
const PILL_HEIGHT = 52;
const SLIDE_MS = 500;
const widthFor = (count: number) => WIDTH[count] ?? WIDTH[3] ?? 0;
const slotFor = (count: number) => (widthFor(count) - PAD * 2) / Math.max(1, count);

export function GlassTabBar({ items, selectedKey, onSelect }: GlassTabBarProps) {
  const ink = useMoodInk();
  const index = Math.max(
    0,
    items.findIndex((item) => item.key === selectedKey),
  );
  const slot = slotFor(items.length);
  const at = useSharedValue(index);
  useEffect(() => {
    at.set(withTiming(index, timingConfig(SLIDE_MS, { easing: 'sheet' })));
  }, [at, index]);
  const pillStyle = useAnimatedStyle(() => ({ transform: [{ translateX: at.get() * slot }] }));
  return (
    <View accessibilityRole="tablist" style={[styles.bar, { width: widthFor(items.length) }]}>
      <GlassBackdrop ink={ink.ink} round={HEIGHT / 2} />
      <Animated.View style={[styles.pill, { width: slot }, glassPill(ink.ink), pillStyle]} />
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
    height: PILL_HEIGHT,
    borderRadius: PILL_HEIGHT / 2,
  },
});
