import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { IconName } from '../../icons';
import { timingConfig, usePrefersReducedMotion } from '../../motion';
import { useTheme } from '../../theme';
import { controlHeight, radius, size, space, withAlpha } from '../../tokens';
import { elevationShadow } from '../elevation-shadow';
import { selectedTabIndex, tabBarLift, tabSlotWidth } from './tab-bar.utils';
import { TabButton } from './TabButton.component';

export type TabBarItem = {
  key: string;
  label: string;
  icon: IconName;
};

type TabBarProps = {
  items: readonly TabBarItem[];
  selectedKey: string;
  onSelect: (key: string) => void;
  bottomInset?: number;
};

const BAR_PADDING = space.xxs;
const BAR_TRANSLUCENCY = 0.94;

function usePillOffset(index: number) {
  const reduceMotion = usePrefersReducedMotion();
  const position = useSharedValue(index);
  useEffect(() => {
    position.set(withTiming(index, timingConfig('long', { easing: 'sheet', reduceMotion })));
  }, [index, position, reduceMotion]);
  return position;
}

export function TabBar({ items, selectedKey, onSelect, bottomInset = 0 }: TabBarProps) {
  const theme = useTheme();
  const [barWidth, setBarWidth] = useState(0);
  const index = selectedTabIndex(
    items.map((item) => item.key),
    selectedKey,
  );
  const slot = tabSlotWidth(barWidth, items.length, BAR_PADDING);
  const position = usePillOffset(index);
  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() * slot }],
  }));

  return (
    <View
      style={{
        pointerEvents: 'box-none',
        paddingBottom: tabBarLift(bottomInset, space.md, space.lg),
        paddingHorizontal: space.giant,
      }}
    >
      <View
        accessibilityRole="tablist"
        onLayout={(event) => {
          setBarWidth(event.nativeEvent.layout.width);
        }}
        style={{
          flexDirection: 'row',
          padding: BAR_PADDING,
          borderRadius: radius.full,
          borderWidth: size.hairline,
          borderColor: theme.color.outline,
          backgroundColor: withAlpha(theme.color.surface, BAR_TRANSLUCENCY),
          boxShadow: elevationShadow('floating', theme),
        }}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              top: BAR_PADDING,
              left: BAR_PADDING,
              width: slot,
              height: controlHeight.large,
              borderRadius: radius.full,
              backgroundColor: theme.color.surfaceRaised,
              boxShadow: elevationShadow('low', theme),
            },
            pillStyle,
          ]}
        />
        {items.map((item) => (
          <TabButton
            key={item.key}
            label={item.label}
            icon={item.icon}
            selected={item.key === selectedKey}
            onPress={() => {
              onSelect(item.key);
            }}
          />
        ))}
      </View>
    </View>
  );
}
