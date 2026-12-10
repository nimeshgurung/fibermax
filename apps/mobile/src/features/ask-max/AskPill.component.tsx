import {
  Text,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { MicGlyph, askMicDisc, askPillGlass } from '@/shared/navigation';
import type { Pill } from './usePill.hook';
import { pillGeometry } from './usePill.hook';

const WEB = Platform.OS === 'web';
const BARS = [0, 1, 2, 3, 4];
const WORD_GAP = 3.875;

function Word({ text }: { text: string }) {
  const { color } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const fade = useSharedValue(0);
  const rise = useSharedValue(0);
  useEffect(() => {
    fade.set(withTiming(1, timingConfig(200, { easing: 'cssEase', reduceMotion })));
    rise.set(withTiming(1, timingConfig(320, { easing: 'bounce', reduceMotion })));
  }, [fade, reduceMotion, rise]);
  const style = useAnimatedStyle(() => {
    const base = { opacity: fade.get(), transform: [{ translateY: 6 * (1 - rise.get()) }] };
    return WEB ? { ...base, filter: `blur(${3 * (1 - fade.get())}px)` } : base;
  });
  return (
    <Animated.View style={[{ marginRight: WORD_GAP }, style]}>
      <Text variant="spokenQuestion" ink={color.ink}>
        {text}
      </Text>
    </Animated.View>
  );
}

const wobble = (time: number, seed: number) => {
  'worklet';
  return Math.abs(Math.sin(time * 1.3 + seed) * 0.6 + Math.sin(time * 2.9 + seed * 1.7) * 0.4);
};

function useWave(talking: SharedValue<number>) {
  const reduceMotion = usePrefersReducedMotion();
  const amp = useSharedValue(0);
  const clock = useSharedValue(0);
  useFrameCallback((frame) => {
    'worklet';
    const target = talking.get() ? 0.45 + 0.55 * wobble(frame.timeSinceFirstFrame / 125, 4) : 0.12;
    amp.set(amp.get() + (target - amp.get()) * 0.2);
    clock.set(frame.timeSinceFirstFrame / 1000);
  }, !reduceMotion);
  return { amp, clock, still: reduceMotion };
}

function Bar({ index, wave }: { index: number; wave: ReturnType<typeof useWave> }) {
  const { color } = useTheme();
  const style = useAnimatedStyle(() => {
    const level = wave.still
      ? 0.5
      : Math.min(
          1,
          Math.max(
            0.16,
            0.16 +
              wave.amp.get() * (0.35 + 0.65 * wobble(wave.clock.get() * 9 + index * 1.7, index)),
          ),
        );
    return { transform: [{ scaleY: level }] };
  });
  return (
    <Animated.View
      style={[{ width: 3.5, height: 22, borderRadius: 2, backgroundColor: color.deep }, style]}
    />
  );
}

function MicDisc({ wave }: { wave: ReturnType<typeof useWave> }) {
  const theme = useTheme();
  const { color } = theme;
  const glow = withAlpha(color.deep, 0.32);
  const ring = withAlpha(color.brand, 0.32);
  const ampStyle = useAnimatedStyle(() => ({
    boxShadow: [
      { offsetX: 0, offsetY: 4, blurRadius: 12, color: glow },
      {
        offsetX: 0,
        offsetY: 0,
        blurRadius: 0,
        spreadDistance: wave.still ? 0 : wave.amp.get() * 8,
        color: ring,
      },
    ],
  }));
  return (
    <Animated.View style={[askMicDisc(theme), ampStyle]}>
      <MicGlyph />
    </Animated.View>
  );
}

function WaveBars({ wave }: { wave: ReturnType<typeof useWave> }) {
  return (
    <View
      style={{
        position: 'absolute',
        right: 16,
        top: '50%',
        marginTop: -11,
        height: 22,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3,
      }}
    >
      {BARS.map((index) => (
        <Bar key={index} index={index} wave={wave} />
      ))}
    </View>
  );
}

function useLiveStyles(live: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const shown = useSharedValue(0);
  const slide = useSharedValue(0);
  useEffect(() => {
    shown.set(withTiming(live ? 1 : 0, timingConfig(200, { easing: 'cssEase', reduceMotion })));
    slide.set(withTiming(live ? 1 : 0, timingConfig(350, { easing: 'springy', reduceMotion })));
  }, [live, reduceMotion, shown, slide]);
  const labelStyle = useAnimatedStyle(() => ({
    opacity: 1 - shown.get(),
    transform: [{ translateX: -10 * slide.get() }],
  }));
  const liveStyle = useAnimatedStyle(() => ({ opacity: shown.get() }));
  return { labelStyle, liveStyle };
}

function SpokenWords({ pill }: { pill: Pill }) {
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ flexDirection: 'row', flexWrap: 'wrap' }}
      onLayout={(event) => {
        pill.measureText(event.nativeEvent.layout.height);
      }}
    >
      {pill.words.map((word) => (
        <Word key={word.id} text={word.text} />
      ))}
    </View>
  );
}

export function AskPill({ pill }: { pill: Pill }) {
  const theme = useTheme();
  const { color } = theme;
  const wave = useWave(pill.talking);
  const styles = useLiveStyles(pill.live);
  return (
    <Animated.View
      testID="ask-pill"
      accessibilityLabel={pill.live ? 'Listening' : 'Ask Max'}
      style={[
        {
          position: 'absolute',
          bottom: pillGeometry.bottom,
          overflow: 'hidden',
          ...askPillGlass(theme),
        },
        pill.shapeStyle,
      ]}
    >
      <MicDisc wave={wave} />
      <Animated.View
        style={[
          {
            position: 'absolute',
            left: pillGeometry.textLeft,
            top: 0,
            bottom: 0,
            justifyContent: 'center',
          },
          styles.labelStyle,
        ]}
      >
        <View
          onLayout={(event) => {
            pill.measureLabel(event.nativeEvent.layout.width);
          }}
        >
          <Text variant="pillLabel" ink={color.ink}>
            Ask Max
          </Text>
        </View>
      </Animated.View>
      <Animated.View
        style={[
          {
            position: 'absolute',
            left: pillGeometry.textLeft,
            top: 0,
            bottom: 0,
            width: pillGeometry.textWidth,
            justifyContent: 'center',
          },
          styles.liveStyle,
        ]}
      >
        <SpokenWords pill={pill} />
      </Animated.View>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.liveStyle]}>
        <WaveBars wave={wave} />
      </Animated.View>
    </Animated.View>
  );
}
