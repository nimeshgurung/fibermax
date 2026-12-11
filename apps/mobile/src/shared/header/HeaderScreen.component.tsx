import { VerticalGradient, useTheme } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, { useAnimatedRef, useScrollOffset } from 'react-native-reanimated';
import type { AnimatedRef } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { headerLayout, safeHeaderTop } from './header.utils';
import { BackButton } from './HeaderButton.component';
import { ScreenHeader } from './ScreenHeader.component';

const BACKGROUND_STOP = 0.46;
const CONTENT_BOTTOM = 200;
const FADE_HEIGHT = 190;

type HeaderScreenProps = {
  title: string;
  children: ReactNode;
  back?: string;
  trailing?: ReactNode;
  subtitle?: ReactNode;
  accessory?: ReactNode;
  scrollRef?: AnimatedRef<Animated.ScrollView>;
  contentStyle?: ViewStyle;
  bottomFade?: boolean;
  fixed?: boolean;
  overlay?: ReactNode;
};

function BottomFade() {
  const { color } = useTheme();
  return (
    <VerticalGradient
      style={styles.fade}
      stops={[
        { offset: 0, colour: color.tint, opacity: 0 },
        { offset: 0.55, colour: color.tint, opacity: 0.88 },
        { offset: 1, colour: color.tint },
      ]}
    />
  );
}

function PageBackground() {
  const { color } = useTheme();
  return (
    <VerticalGradient
      style={StyleSheet.absoluteFill}
      stops={[
        { offset: 0, colour: color.sky },
        { offset: BACKGROUND_STOP, colour: color.tint },
        { offset: 1, colour: color.tint },
      ]}
    />
  );
}

type ScreenBodyProps = {
  fixed: boolean;
  scrollRef: AnimatedRef<Animated.ScrollView>;
  contentTop: number;
  contentStyle?: ViewStyle;
  children: ReactNode;
};

function ScreenBody({ fixed, scrollRef, contentTop, contentStyle, children }: ScreenBodyProps) {
  if (fixed) return <View style={StyleSheet.absoluteFill}>{children}</View>;
  return (
    <Animated.ScrollView
      ref={scrollRef}
      style={StyleSheet.absoluteFill}
      contentContainerStyle={[
        { paddingTop: contentTop, paddingBottom: CONTENT_BOTTOM },
        contentStyle,
      ]}
      showsVerticalScrollIndicator={false}
      contentInsetAdjustmentBehavior="never"
    >
      {children}
    </Animated.ScrollView>
  );
}

function backButton(back: string | undefined): ReactNode {
  return back === undefined ? undefined : <BackButton label={back} />;
}

export function useHeaderTop(): number {
  return safeHeaderTop(useSafeAreaInsets().top);
}

export function HeaderScreen({
  title,
  children,
  back,
  trailing,
  subtitle,
  accessory,
  scrollRef,
  contentStyle,
  bottomFade = false,
  fixed = false,
  overlay,
}: HeaderScreenProps) {
  const { color } = useTheme();
  const top = useHeaderTop();
  const ownRef = useAnimatedRef<Animated.ScrollView>();
  const ref = scrollRef ?? ownRef;
  const offset = useScrollOffset(fixed ? null : ref);
  const layout = headerLayout({
    top,
    back: back !== undefined,
    subtitle: subtitle !== undefined,
    accessory: accessory !== undefined,
  });
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: color.surface }]}>
      <PageBackground />
      <ScreenBody
        fixed={fixed}
        scrollRef={ref}
        contentTop={layout.contentTop}
        contentStyle={contentStyle}
      >
        {children}
      </ScreenBody>
      {bottomFade ? <BottomFade /> : null}
      <ScreenHeader
        title={title}
        offset={offset}
        layout={layout}
        leading={backButton(back)}
        trailing={trailing}
        subtitle={subtitle}
        accessory={accessory}
      />
      {overlay}
    </View>
  );
}

const styles = StyleSheet.create({
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: FADE_HEIGHT },
});
