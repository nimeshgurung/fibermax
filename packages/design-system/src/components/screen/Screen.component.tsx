import { useState } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, { useAnimatedRef, useScrollOffset } from 'react-native-reanimated';
import type { AnimatedRef } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import type { SpaceToken } from '../../tokens';
import { LargeTitleHeader } from '../large-title-header';
import { screenBarColor } from './screen.constants';
import type { ScreenBackgroundStyle } from './screen.constants';
import { screenPadding } from './screen.utils';
import { ScreenBackground } from './ScreenBackground.component';

export type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  background?: ScreenBackgroundStyle;
  title?: string;
  subtitle?: string;
  trailing?: ReactNode;
  gap?: SpaceToken;
  gutter?: boolean;
};

type ScreenBodyProps = {
  children: ReactNode;
  scroll: boolean;
  scrollRef: AnimatedRef<Animated.ScrollView>;
  contentStyle: ViewStyle;
};

function ScreenBody({ children, scroll, scrollRef, contentStyle }: ScreenBodyProps) {
  if (!scroll) return <View style={[styles.fill, contentStyle]}>{children}</View>;
  return (
    <Animated.ScrollView
      ref={scrollRef}
      style={styles.fill}
      contentContainerStyle={contentStyle}
      contentInsetAdjustmentBehavior="never"
    >
      {children}
    </Animated.ScrollView>
  );
}

export function Screen({
  children,
  scroll = false,
  background = 'gradient',
  title,
  subtitle,
  trailing,
  gap = 'xl',
  gutter = true,
}: ScreenProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scroll ? scrollRef : null);
  const [headerHeight, setHeaderHeight] = useState<number | null>(null);
  const contentStyle = screenPadding({
    safeTop: insets.top,
    safeBottom: insets.bottom,
    hasTitle: title !== undefined,
    headerHeight,
    gutter,
    gap,
  });

  return (
    <View style={[styles.fill, { backgroundColor: color.background }]}>
      {background === 'gradient' ? <ScreenBackground /> : null}
      <ScreenBody scroll={scroll} scrollRef={scrollRef} contentStyle={contentStyle}>
        {children}
      </ScreenBody>
      {title ? (
        <LargeTitleHeader
          title={title}
          subtitle={subtitle}
          trailing={trailing}
          scrollOffset={scrollOffset}
          barColor={screenBarColor[background]}
          onHeightChange={setHeaderHeight}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
