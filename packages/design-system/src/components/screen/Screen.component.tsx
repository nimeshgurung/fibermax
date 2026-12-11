import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, { useAnimatedRef } from 'react-native-reanimated';
import type { AnimatedRef } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../theme';
import type { SpaceToken } from '../../tokens';
import type { ScreenBackgroundStyle } from './screen.constants';
import { screenPadding } from './screen.utils';
import { ScreenBackground } from './ScreenBackground.component';

export type ScreenProps = {
  children: ReactNode;
  scroll?: boolean;
  background?: ScreenBackgroundStyle;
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
  gap = 'xl',
  gutter = true,
}: ScreenProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const contentStyle = screenPadding({
    safeTop: insets.top,
    safeBottom: insets.bottom,
    gutter,
    gap,
  });

  return (
    <View style={[styles.fill, { backgroundColor: color.background }]}>
      {background === 'gradient' ? <ScreenBackground /> : null}
      <ScreenBody scroll={scroll} scrollRef={scrollRef} contentStyle={contentStyle}>
        {children}
      </ScreenBody>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
