import { useState } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import type { ColorRole } from '../../theme';
import { controlHeight, layout, size, space } from '../../tokens';
import { largeTitleCollapse } from './large-title-header.utils';

export type LargeTitleHeaderProps = {
  title: string;
  subtitle?: string;
  trailing?: ReactNode;
  scrollOffset: SharedValue<number>;
  barColor?: ColorRole;
  onHeightChange?: (height: number) => void;
};

type CollapseInput = {
  scrollOffset: SharedValue<number>;
  collapseDistance: number;
};

type InlineTitleRowProps = CollapseInput & {
  title: string;
  trailing: ReactNode;
  top: number;
};

function InlineTitleRow({
  title,
  trailing,
  top,
  scrollOffset,
  collapseDistance,
}: InlineTitleRowProps) {
  const titleStyle = useAnimatedStyle(() => ({
    opacity: largeTitleCollapse(scrollOffset.get(), collapseDistance).inlineOpacity,
  }));
  return (
    <View pointerEvents="box-none" style={[styles.barRow, { top, height: controlHeight.regular }]}>
      <Animated.View
        style={[{ paddingHorizontal: size.touchTarget }, titleStyle]}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Text variant="headline" numberOfLines={1}>
          {title}
        </Text>
      </Animated.View>
      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
    </View>
  );
}

function BarBackground({
  height,
  barColor,
  scrollOffset,
  collapseDistance,
}: CollapseInput & { height: number; barColor: ColorRole }) {
  const { color } = useTheme();
  const barStyle = useAnimatedStyle(() => ({
    opacity: largeTitleCollapse(scrollOffset.get(), collapseDistance).barOpacity,
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.bar,
        {
          height,
          backgroundColor: color[barColor],
          borderBottomWidth: size.hairline,
          borderColor: color.outline,
        },
        barStyle,
      ]}
    />
  );
}

export function LargeTitleHeader({
  title,
  subtitle,
  trailing,
  scrollOffset,
  barColor = 'background',
  onHeightChange,
}: LargeTitleHeaderProps) {
  const insets = useSafeAreaInsets();
  const [collapseDistance, setCollapseDistance] = useState(0);
  const barHeight = insets.top + controlHeight.regular;
  const collapse = { scrollOffset, collapseDistance };
  const largeStyle = useAnimatedStyle(() => {
    const state = largeTitleCollapse(scrollOffset.get(), collapseDistance);
    return {
      opacity: state.largeOpacity,
      transform: [{ translateY: state.largeShift }, { scale: state.largeScale }],
    };
  });

  return (
    <View
      pointerEvents="box-none"
      style={styles.overlay}
      onLayout={(event) => onHeightChange?.(event.nativeEvent.layout.height)}
    >
      <Animated.View
        pointerEvents="none"
        onLayout={(event) => {
          setCollapseDistance(event.nativeEvent.layout.height);
        }}
        style={[styles.large, { marginTop: barHeight }, largeStyle]}
      >
        <Text variant="largeTitle">{title}</Text>
        {subtitle ? (
          <Text variant="subheadline" color="textMuted">
            {subtitle}
          </Text>
        ) : null}
      </Animated.View>
      <BarBackground height={barHeight} barColor={barColor} {...collapse} />
      <InlineTitleRow title={title} trailing={trailing} top={insets.top} {...collapse} />
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0 },
  large: {
    paddingHorizontal: layout.screenGutter,
    paddingBottom: space.sm,
    gap: space.xxxs,
    transformOrigin: 'left center',
  },
  bar: { position: 'absolute', top: 0, left: 0, right: 0 },
  barRow: {
    position: 'absolute',
    left: layout.screenGutter,
    right: layout.screenGutter,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trailing: { position: 'absolute', right: 0, top: 0, bottom: 0, justifyContent: 'center' },
});
