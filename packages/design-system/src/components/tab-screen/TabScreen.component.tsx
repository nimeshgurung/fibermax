import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';
import type { AnimatedRef, SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { smoothstep } from '../../motion/curves';
import { Text } from '../../primitives';
import { useTheme } from '../../theme';
import { withAlpha } from '../../tokens';
import { tabHeader, tabHeaderCollapse } from './tab-screen.constants';
import { VerticalGradient } from './VerticalGradient.component';

export type TabScreenProps = {
  title: string;
  trailing?: ReactNode;
  segments?: ReactNode;
  children: ReactNode;
  contentTop: number;
  bottomFade?: boolean;
  miniRise?: boolean;
  scrollRef?: AnimatedRef<Animated.ScrollView>;
  backdrop?: ReactNode;
};

function useHeaderStyles(offset: SharedValue<number>, miniRise: boolean) {
  const large = useAnimatedStyle(() => {
    const s = Math.max(0, offset.get());
    const [from, to] = tabHeaderCollapse.largeFade;
    return { opacity: 1 - smoothstep(from, to, s), transform: [{ translateY: -s }] };
  });
  const bar = useAnimatedStyle(() => {
    const [from, to] = tabHeaderCollapse.barFade;
    return { opacity: smoothstep(from, to, Math.max(0, offset.get())) };
  });
  const mini = useAnimatedStyle(() => {
    const [from, to] = tabHeaderCollapse.miniFade;
    const shown = smoothstep(from, to, Math.max(0, offset.get()));
    const rise = miniRise ? (1 - shown) * tabHeaderCollapse.miniRise : 0;
    return { opacity: shown, transform: [{ translateY: rise }] };
  });
  return { large, bar, mini };
}

type HeaderProps = Pick<TabScreenProps, 'title' | 'trailing' | 'segments' | 'backdrop'> & {
  styles: ReturnType<typeof useHeaderStyles>;
  top: (value: number) => number;
};

function TabHeader({ title, trailing, segments, backdrop, styles, top }: HeaderProps) {
  const { color } = useTheme();
  return (
    <View pointerEvents="box-none" style={[headerStyles.head, { height: top(tabHeader.height) }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          headerStyles.fill,
          {
            boxShadow: [
              {
                offsetX: 0,
                offsetY: 0.5,
                blurRadius: 0,
                color: withAlpha(color.ink, tabHeader.hairlineAlpha),
              },
            ],
          },
          styles.bar,
        ]}
      >
        {backdrop}
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: withAlpha(color.surfaceRaised, tabHeader.glassAlpha) },
          ]}
        />
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        style={[headerStyles.large, { top: top(tabHeader.titleTop) }, styles.large]}
      >
        <Text variant="screenTitle" numberOfLines={1}>
          {title}
        </Text>
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[headerStyles.mini, { top: top(tabHeader.miniTop) }, styles.mini]}
      >
        <Text variant="headline" align="center" size={17} leading={24}>
          {title}
        </Text>
      </Animated.View>
      {segments ? (
        <View style={[headerStyles.segments, { top: top(tabHeader.segmentTop) }]}>{segments}</View>
      ) : null}
      {trailing ? (
        <View style={[headerStyles.trailing, { top: top(tabHeader.titleTop) }]}>{trailing}</View>
      ) : null}
    </View>
  );
}

function BottomFade() {
  const { color } = useTheme();
  return (
    <VerticalGradient
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: tabHeader.fadeHeight,
      }}
      stops={[
        { offset: 0, colour: color.tint, opacity: 0 },
        { offset: tabHeader.fadeMidStop, colour: color.tint, opacity: tabHeader.fadeMidAlpha },
        { offset: 1, colour: color.tint },
      ]}
    />
  );
}

export function TabScreen({
  title,
  trailing,
  segments,
  children,
  contentTop,
  bottomFade = false,
  miniRise = true,
  scrollRef,
  backdrop,
}: TabScreenProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const ownRef = useAnimatedRef<Animated.ScrollView>();
  const ref = scrollRef ?? ownRef;
  const offset = useScrollOffset(ref);
  const styles = useHeaderStyles(offset, miniRise);
  const shift = Math.max(insets.top, tabHeader.statusAllowance) - tabHeader.statusAllowance;
  const top = (value: number) => value + shift;
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: color.surface }]}>
      <VerticalGradient
        style={StyleSheet.absoluteFill}
        stops={[
          { offset: 0, colour: color.sky },
          { offset: tabHeader.backgroundStop, colour: color.tint },
          { offset: 1, colour: color.tint },
        ]}
      />
      <Animated.ScrollView
        ref={ref}
        style={StyleSheet.absoluteFill}
        contentContainerStyle={{
          paddingTop: top(contentTop),
          paddingBottom: tabHeader.contentBottom,
        }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        {children}
      </Animated.ScrollView>
      {bottomFade ? <BottomFade /> : null}
      <TabHeader
        title={title}
        trailing={trailing}
        segments={segments}
        backdrop={backdrop}
        styles={styles}
        top={top}
      />
    </View>
  );
}

const headerStyles = StyleSheet.create({
  head: { position: 'absolute', left: 0, right: 0, top: 0 },
  fill: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  large: {
    position: 'absolute',
    left: tabHeader.titleLeft,
    right: tabHeader.titleRight,
    transformOrigin: 'left center',
  },
  mini: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: tabHeader.miniHeight,
    justifyContent: 'center',
  },
  segments: { position: 'absolute', left: tabHeader.segmentInset, right: tabHeader.segmentInset },
  trailing: { position: 'absolute', right: tabHeader.trailingRight },
});
