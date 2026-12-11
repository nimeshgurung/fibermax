import { Icon, Pressable, fixedColors, radius, withAlpha } from '@fibermax/design-system';
import { router } from 'expo-router';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { headerLayout, useHeaderTop } from '@/shared/header';
import { GlassBackdrop } from '@/shared/navigation';
import { sceneLayout } from './today-scene.utils';
import { useCssTransition } from './useCssTransition.hook';
import { useSceneInk } from './useSceneInk.hook';

const SIZE = 40;
const RIGHT = 16;
const SHEET_FADE = 3;
const HIDDEN_SCALE = 0.6;
const FADE_MS = 250;
const SCALE_MS = 400;
const fadeCurve = Easing.bezier(0.25, 0.1, 0.25, 1).factory();
const scaleCurve = Easing.bezier(0.32, 0.72, 0, 1).factory();

type TodayGearProps = { sheetTop: SharedValue<number>; busy: SharedValue<number> };

export function TodayGear({ sheetTop, busy }: TodayGearProps) {
  const { width } = useWindowDimensions();
  const ink = useSceneInk();
  const top = headerLayout({
    top: useHeaderTop(),
    back: false,
    subtitle: false,
    accessory: false,
  }).buttonTop;
  const lastFade = useSharedValue(1);
  const opacity = useCssTransition(
    () => {
      'worklet';
      const faded = 1 - Math.min(1, sceneLayout(sheetTop.get(), width).eased * SHEET_FADE);
      const shown = lastFade.get();
      lastFade.set(Math.round(faded * 100) / 100);
      return busy.get() ? 0 : shown;
    },
    { initial: 1, duration: FADE_MS, easing: fadeCurve },
  );
  const scale = useCssTransition(
    () => {
      'worklet';
      return busy.get() ? HIDDEN_SCALE : 1;
    },
    { initial: 1, duration: SCALE_MS, easing: scaleCurve },
  );
  const style = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ scale: scale.get() }],
    pointerEvents: busy.get() || sceneLayout(sheetTop.get(), width).eased > 0.3 ? 'none' : 'auto',
  }));
  return (
    <Animated.View style={[styles.anchor, { top }, style]}>
      <Pressable
        feedback="icon"
        accessibilityLabel="Settings"
        onPress={() => {
          router.push('/settings');
        }}
        style={styles.disc}
      >
        <GlassBackdrop ink={ink.ink} round={SIZE / 2} />
        <Icon name="gear" size="gear" ink={ink.ink} />
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  anchor: { position: 'absolute', right: RIGHT, width: SIZE, height: SIZE },
  disc: {
    width: SIZE,
    height: SIZE,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: withAlpha(fixedColors.white, 0),
  },
});
