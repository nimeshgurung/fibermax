import {
  Pressable,
  Text,
  VerticalGradient,
  smoothstep,
  tabHeader,
  withAlpha,
} from '@fibermax/design-system';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';
import type { AnimatedRef, SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { glassShadow } from './glass.styles';
import { pageMotion } from './kit.motion';
import { BackMark } from './Marks.component';
import { PageCta } from './PageCta.component';
import type { CtaProps } from './PageCta.component';
import { useChallengeInk } from './useChallengeInk.hook';

type ChallengePageProps = {
  title: string;
  sub?: ReactNode;
  children: ReactNode;
  cta?: CtaProps;
  overlay?: ReactNode;
  full?: boolean;
};

const BAR = 106;
const CONTENT_TOP = 176;
const CONTENT_BOTTOM = 200;

function useCollapse(offset: SharedValue<number>) {
  const large = useAnimatedStyle(() => {
    const s = Math.max(0, offset.get());
    const [from, to] = pageMotion.largeFade;
    return { opacity: 1 - smoothstep(from, to, s), transform: [{ translateY: -s }] };
  });
  const bar = useAnimatedStyle(() => {
    const [from, to] = pageMotion.barFade;
    return { opacity: smoothstep(from, to, Math.max(0, offset.get())) };
  });
  const mini = useAnimatedStyle(() => {
    const [from, to] = pageMotion.miniFade;
    return { opacity: smoothstep(from, to, Math.max(0, offset.get())) };
  });
  return { large, bar, mini };
}

function BackButton({ top, label }: { top: number; label: string }) {
  const ink = useChallengeInk();
  return (
    <Pressable
      feedback="icon"
      accessibilityLabel={label}
      onPress={() => {
        router.back();
      }}
      style={{
        position: 'absolute',
        left: 14,
        top,
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: withAlpha(ink.white, 0.7),
        boxShadow: glassShadow(ink.ink),
      }}
    >
      <View style={{ marginLeft: -2 }}>
        <BackMark size={22} colour={ink.ink} />
      </View>
    </Pressable>
  );
}

function BottomFade() {
  const ink = useChallengeInk();
  return (
    <VerticalGradient
      style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 190 }}
      stops={[
        { offset: 0, colour: ink.tint, opacity: 0 },
        { offset: 0.55, colour: ink.tint, opacity: 0.88 },
        { offset: 1, colour: ink.tint },
      ]}
    />
  );
}

type ChromeProps = {
  title: string;
  sub?: ReactNode;
  shift: number;
  motion: ReturnType<typeof useCollapse>;
};

function PageChrome({ title, sub, shift, motion }: ChromeProps) {
  const ink = useChallengeInk();
  return (
    <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, { zIndex: 3 }]}>
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            left: 0,
            right: 0,
            top: 0,
            height: BAR + shift,
            backgroundColor: withAlpha(ink.white, 0.52),
            boxShadow: [{ offsetX: 0, offsetY: 0.5, blurRadius: 0, color: ink.shadow(0.12) }],
          },
          motion.bar,
        ]}
      />
      <Animated.View
        pointerEvents="none"
        style={[{ position: 'absolute', left: 22, right: 22, top: 108 + shift }, motion.large]}
      >
        <Text variant="screenTitle" size={34} leading={36} numberOfLines={1}>
          {title}
        </Text>
        {sub ? <View style={{ marginTop: 6 }}>{sub}</View> : null}
      </Animated.View>
      <Animated.View
        pointerEvents="none"
        accessibilityElementsHidden
        style={[{ position: 'absolute', left: 64, right: 64, top: 66 + shift }, motion.mini]}
      >
        <Text variant="headline" align="center" size={17} leading={24} numberOfLines={1}>
          {title}
        </Text>
      </Animated.View>
      <BackButton top={58 + shift} label="Back to Challenges" />
    </View>
  );
}

type BodyProps = {
  full: boolean;
  shift: number;
  scrollRef: AnimatedRef<Animated.ScrollView>;
  children: ReactNode;
};

function PageBody({ full, shift, scrollRef, children }: BodyProps) {
  if (full) return <View style={StyleSheet.absoluteFill}>{children}</View>;
  return (
    <>
      <Animated.ScrollView
        ref={scrollRef}
        style={StyleSheet.absoluteFill}
        contentContainerStyle={{
          paddingTop: CONTENT_TOP + shift,
          paddingBottom: CONTENT_BOTTOM,
          paddingHorizontal: 16,
          gap: 16,
        }}
        showsVerticalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
      >
        {children}
      </Animated.ScrollView>
      <BottomFade />
    </>
  );
}

export function ChallengePage({ title, sub, children, cta, overlay, full }: ChallengePageProps) {
  const ink = useChallengeInk();
  const insets = useSafeAreaInsets();
  const shift = Math.max(0, insets.top - tabHeader.statusAllowance);
  const ref = useAnimatedRef<Animated.ScrollView>();
  const motion = useCollapse(useScrollOffset(full ? null : ref));
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: ink.tint }]}>
      <VerticalGradient
        style={StyleSheet.absoluteFill}
        stops={[
          { offset: 0, colour: ink.sky },
          { offset: tabHeader.backgroundStop, colour: ink.tint },
          { offset: 1, colour: ink.tint },
        ]}
      />
      <PageBody full={Boolean(full)} shift={shift} scrollRef={ref}>
        {children}
      </PageBody>
      <PageChrome title={title} sub={sub} shift={shift} motion={motion} />
      {overlay}
      {cta ? <PageCta {...cta} /> : null}
    </View>
  );
}

export function PageSub({ text }: { text: string }) {
  return (
    <Text variant="footnote" color="textMuted" emphasized size={13} leading={15.6}>
      {text}
    </Text>
  );
}
