import { Mascot, ThemeScope, mascotSize, useTheme } from '@fibermax/design-system';
import { StyleSheet } from 'react-native';
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated';
import { useLaunched } from '@/shared/launch';
import { splashBeats, splashFadeGrow, splashMaxFadeLead } from './splash.motion';
import { useSplashScript } from './useSplashScript.hook';

const SIZE = mascotSize.hero;
const FULL_COLOUR = 1;

function SplashStage() {
  const { maxRef, ready, travel, fade, move, screen } = useSplashScript(SIZE);
  const { color } = useTheme();

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: 1 - Math.max(fade.get(), interpolate(travel.get(), [0, 0.75], [0, 1], 'clamp')),
  }));

  const maxStyle = useAnimatedStyle(() => {
    const at = travel.get();
    const { dx, dy, scale } = move.get();
    const lift = Math.sin(Math.PI * at) * splashBeats.lift;
    return {
      opacity: 1 - Math.min(1, fade.get() * splashMaxFadeLead),
      transform: [
        { translateX: dx * at },
        { translateY: dy * at - lift },
        { scale: 1 + (scale - 1) * at + fade.get() * splashFadeGrow },
      ],
    };
  });

  return (
    <>
      <Animated.View
        style={[StyleSheet.absoluteFill, { backgroundColor: color.sky }, backdropStyle]}
      />
      <Animated.View
        pointerEvents="none"
        style={[
          {
            position: 'absolute',
            left: (screen.width - SIZE) / 2,
            top: (screen.height - SIZE) / 2,
          },
          maxStyle,
        ]}
      >
        {ready ? <Mascot ref={maxRef} size="hero" /> : null}
      </Animated.View>
    </>
  );
}

export function LaunchSplash() {
  const launched = useLaunched();
  if (launched) return null;
  return (
    <ThemeScope progress={FULL_COLOUR}>
      <SplashStage />
    </ThemeScope>
  );
}
