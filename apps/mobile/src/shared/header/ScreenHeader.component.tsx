import { Text, useTheme, withAlpha } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useDerivedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { headerMetrics } from './header.constants';
import { headerCollapse } from './header.utils';
import type { HeaderLayout } from './header.utils';
import { HeaderBlur } from './HeaderBlur.component';

type ScreenHeaderProps = {
  title: string;
  offset: SharedValue<number>;
  layout: HeaderLayout;
  leading?: ReactNode;
  trailing?: ReactNode;
  subtitle?: ReactNode;
  accessory?: ReactNode;
  barRadius?: number;
};

const m = headerMetrics;
const besideButton = m.buttonInset + m.buttonSize + m.buttonInset;

function useHeaderMotion(offset: SharedValue<number>, travel: number) {
  const state = useDerivedValue(() => headerCollapse(offset.get(), travel));
  const bar = useAnimatedStyle(() => ({ opacity: state.get().barOpacity }));
  const large = useAnimatedStyle(() => {
    const s = state.get();
    return {
      opacity: s.largeOpacity,
      transform: [{ translateY: s.largeShift }, { scale: s.largeScale }],
    };
  });
  const mini = useAnimatedStyle(() => {
    const s = state.get();
    return { opacity: s.miniOpacity, transform: [{ translateY: s.miniShift }] };
  });
  const accessory = useAnimatedStyle(() => ({
    transform: [{ translateY: state.get().accessoryShift }],
  }));
  return { bar, large, mini, accessory };
}

function HeaderBar({ height, radius, style }: { height: number; radius: number; style: object }) {
  const { color } = useTheme();
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.bar,
        {
          height,
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
          boxShadow: [
            {
              offsetX: 0,
              offsetY: 0.5,
              blurRadius: 0,
              color: withAlpha(color.ink, m.hairlineAlpha),
            },
          ],
        },
        style,
      ]}
    >
      <View
        style={[
          StyleSheet.absoluteFill,
          { overflow: 'hidden', borderTopLeftRadius: radius, borderTopRightRadius: radius },
        ]}
      >
        <HeaderBlur />
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: withAlpha(color.surfaceRaised, m.glassAlpha) },
          ]}
        />
      </View>
    </Animated.View>
  );
}

type LargeTitleProps = {
  title: string;
  subtitle?: ReactNode;
  layout: HeaderLayout;
  right: number;
  style: object;
};

function LargeTitle({ title, subtitle, layout, right, style }: LargeTitleProps) {
  return (
    <View pointerEvents="none" style={[styles.clip, { top: layout.clipTop }]}>
      <Animated.View
        style={[styles.large, { top: layout.titleTop - layout.clipTop, right }, style]}
      >
        <Text variant="screenTitle" numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? <View style={styles.subtitle}>{subtitle}</View> : null}
      </Animated.View>
    </View>
  );
}

function titleRightInset(leading: ReactNode, trailing: ReactNode): number {
  return trailing && !leading ? besideButton : m.titleInset;
}

export function ScreenHeader({
  title,
  offset,
  layout,
  leading,
  trailing,
  subtitle,
  accessory,
  barRadius = 0,
}: ScreenHeaderProps) {
  const motion = useHeaderMotion(offset, layout.accessoryTravel);
  const slot = { top: layout.buttonTop };
  return (
    <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, styles.layer]}>
      <HeaderBar height={layout.barHeight} radius={barRadius} style={motion.bar} />
      <LargeTitle
        title={title}
        subtitle={subtitle}
        layout={layout}
        right={titleRightInset(leading, trailing)}
        style={motion.large}
      />
      {accessory ? (
        <Animated.View style={[styles.accessory, { top: layout.accessoryTop }, motion.accessory]}>
          {accessory}
        </Animated.View>
      ) : null}
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.mini, { top: layout.miniTop }, motion.mini]}
      >
        <Text variant="headline" align="center" size={17} leading={m.miniLine} numberOfLines={1}>
          {title}
        </Text>
      </Animated.View>
      {leading ? <View style={[styles.leading, slot]}>{leading}</View> : null}
      {trailing ? <View style={[styles.trailing, slot]}>{trailing}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  layer: { zIndex: 3 },
  bar: { position: 'absolute', left: 0, right: 0, top: 0 },
  clip: { position: 'absolute', left: 0, right: 0, bottom: 0, overflow: 'hidden' },
  large: { position: 'absolute', left: m.titleInset, transformOrigin: 'left top' },
  subtitle: { marginTop: m.subtitleLine - 16, height: 16, justifyContent: 'center' },
  accessory: {
    position: 'absolute',
    left: m.buttonInset,
    right: m.buttonInset,
    height: m.accessoryHeight,
  },
  mini: { position: 'absolute', left: m.miniInset, right: m.miniInset },
  leading: { position: 'absolute', left: m.buttonInset },
  trailing: { position: 'absolute', right: m.buttonInset },
});
