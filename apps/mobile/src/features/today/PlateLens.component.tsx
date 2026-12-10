import {
  Pressable,
  Text,
  fixedColors,
  lensBeats,
  mix,
  radius,
  timingConfig,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import type { ImageSourcePropType } from 'react-native';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { lensMeasure as lens, sceneMeasure } from './today-scene.constants';
import { sceneLayout } from './today-scene.utils';

export type LensStage = 'closed' | 'open' | 'seek' | 'found' | 'shot';

type PlateLensProps = {
  stage: LensStage;
  hint: string;
  source: ImageSourcePropType;
  circle: readonly [number, number, number];
  flashes: number;
  sheetTop: SharedValue<number>;
  onSnap: () => void;
};

const DRIFT = { x: 2, y: 1.5, from: -0.35, to: 0.3, scale: 1.015 } as const;
const SHOT_DIM = 0.58;

function useDrift(still: boolean) {
  const swing = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    swing.set(
      withRepeat(
        withTiming(1, timingConfig(lensBeats.drift, { easing: 'cssEaseInOut' })),
        -1,
        true,
      ),
    );
  }, [still, swing]);
  return useAnimatedStyle(() => {
    const k = swing.get();
    return {
      transform: [
        { translateX: -DRIFT.x + 2 * DRIFT.x * k },
        { translateY: DRIFT.y - 2 * DRIFT.y * k },
        { rotate: `${DRIFT.from + (DRIFT.to - DRIFT.from) * k}deg` },
        { scale: DRIFT.scale },
      ],
    };
  });
}

function useGrowFromButton(open: boolean, sheetTop: SharedValue<number>) {
  const { width } = useWindowDimensions();
  const grown = useSharedValue(0);
  useEffect(() => {
    grown.set(
      withTiming(
        open ? 1 : 0,
        timingConfig(open ? lensBeats.open : lensBeats.close, {
          easing: open ? 'lensOpen' : 'lensClose',
        }),
      ),
    );
  }, [grown, open]);
  return useAnimatedStyle(() => {
    const { buttons } = sceneLayout(sheetTop.get(), width);
    const size = sceneMeasure.button * buttons.scale;
    const k = grown.get();
    const dx = buttons.photoX + size / 2 - lens.left - lens.width / 2;
    const dy = buttons.y + size / 2 - lens.top - lens.height / 2;
    const scale = size / lens.width;
    return {
      opacity: k <= 0 ? 0 : lens.openFrom + (1 - lens.openFrom) * Math.min(1, k),
      transform: [
        { translateX: dx * (1 - k) },
        { translateY: dy * (1 - k) },
        { scale: scale + (1 - scale) * k },
      ],
    };
  });
}

function Guide({ stage, circle }: { stage: LensStage; circle: PlateLensProps['circle'] }) {
  const { color } = useTheme();
  const [gx, gy, share] = circle;
  const across = share * 2 * lens.image;
  const found = stage === 'found';
  const shown = useSharedValue(0);
  const size = useSharedValue<number>(lens.guideScale);
  useEffect(() => {
    const target = stage === 'seek' ? lens.seekAlpha : found ? 1 : 0;
    shown.set(withTiming(target, timingConfig(lensBeats.guideFade, { easing: 'cssEase' })));
    size.set(
      withTiming(found ? 1 : lens.guideScale, timingConfig(lensBeats.guide, { easing: 'guide' })),
    );
  }, [found, shown, size, stage]);
  const style = useAnimatedStyle(() => ({
    opacity: shown.get(),
    transform: [{ scale: size.get() }],
  }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: gx * lens.image - across / 2 - 4,
          top: gy * lens.image - across / 2 - 4,
          width: across + 8,
          height: across + 8,
          borderRadius: radius.full,
          borderWidth: lens.ring,
          borderStyle: found ? 'solid' : 'dashed',
          borderColor: found ? color.brand : withAlpha(fixedColors.white, lens.guideAlpha),
        },
        style,
      ]}
    />
  );
}

function Flash({ flashes }: { flashes: number }) {
  const shine = useSharedValue(0);
  useEffect(() => {
    if (flashes === 0) return;
    shine.set(
      withSequence(
        withTiming(0.95, { duration: 0 }),
        withTiming(0, timingConfig(lensBeats.flash, { easing: 'cssEaseOut' })),
      ),
    );
  }, [flashes, shine]);
  const style = useAnimatedStyle(() => ({ opacity: shine.get() }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { backgroundColor: fixedColors.white }, style]}
    />
  );
}

export function PlateLens({
  stage,
  hint,
  source,
  circle,
  flashes,
  sheetTop,
  onSnap,
}: PlateLensProps) {
  const theme = useTheme();
  const open = stage !== 'closed';
  const backdrop = useSharedValue(0);
  useEffect(() => {
    backdrop.set(withTiming(open ? 1 : 0, timingConfig(lensBeats.backdrop, { easing: 'cssEase' })));
  }, [backdrop, open]);
  const backdropStyle = useAnimatedStyle(() => ({ opacity: backdrop.get() }));
  const frameStyle = useGrowFromButton(open, sheetTop);
  const driftStyle = useDrift(stage === 'shot');
  return (
    <Animated.View
      pointerEvents={open ? 'auto' : 'none'}
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundColor: mix(theme.color.ink, fixedColors.black, 1 - lens.backdropInk),
        },
        backdropStyle,
      ]}
    >
      <View style={styles.hint}>
        <Text
          variant="subheadline"
          emphasized
          ink={withAlpha(fixedColors.white, lens.hintAlpha)}
          align="center"
          accessibilityLiveRegion="polite"
        >
          {hint}
        </Text>
      </View>
      <Animated.View
        pointerEvents={open ? 'auto' : 'none'}
        style={[
          styles.frame,
          {
            borderColor: withAlpha(fixedColors.white, lens.outlineAlpha),
          },
          frameStyle,
        ]}
      >
        <Pressable
          feedback="none"
          accessibilityLabel="Viewfinder"
          accessibilityHint="Takes the photo"
          disabled={!open}
          onPress={onSnap}
          style={StyleSheet.absoluteFill}
        >
          <Animated.View style={[styles.image, driftStyle]}>
            <Image
              source={source}
              style={[styles.photo, stage === 'shot' && { opacity: SHOT_DIM }]}
            />
            <Guide stage={stage} circle={circle} />
          </Animated.View>
          <Flash flashes={flashes} />
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  frame: {
    position: 'absolute',
    left: lens.left,
    top: lens.top,
    width: lens.width,
    height: lens.height,
    borderRadius: lens.corner,
    borderCurve: 'continuous',
    borderWidth: 1.5,
    overflow: 'hidden',
    backgroundColor: fixedColors.black,
  },
  hint: { position: 'absolute', left: 0, right: 0, top: lens.hintTop },
  photo: { position: 'absolute', left: 0, top: 0, width: lens.image, height: lens.image },
  image: {
    position: 'absolute',
    left: lens.imageLeft,
    top: 0,
    width: lens.image,
    height: lens.image,
  },
});
