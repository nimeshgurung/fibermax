import {
  Icon,
  Pressable,
  sceneChoreography,
  hapticForInteraction,
  timingConfig,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useScene } from './scene.context';

type SceneMicProps = {
  shown: boolean;
  listening: boolean;
  busy: boolean;
  onPress: () => void;
};

const MIC = {
  size: 84,
  halo: 20,
  haloAlpha: 0.32,
  shadowY: 12,
  shadowBlur: 26,
  shadowAlpha: 0.4,
} as const;
const POP_FROM = 0.4;

function MicFill() {
  const { color } = useTheme();
  return (
    <View
      style={{ position: 'absolute', inset: 0, borderRadius: MIC.size / 2, overflow: 'hidden' }}
    >
      <Svg width={MIC.size} height={MIC.size}>
        <Defs>
          <LinearGradient id="onboarding-mic" x1="0" y1="0" x2="1" y2="1">
            <Stop offset={0} stopColor={color.primary} />
            <Stop offset={1} stopColor={color.deep} />
          </LinearGradient>
        </Defs>
        <Rect width={MIC.size} height={MIC.size} fill="url(#onboarding-mic)" />
      </Svg>
    </View>
  );
}

export function SceneMic({ shown, listening, busy, onPress }: SceneMicProps) {
  const { color } = useTheme();
  const { level, still } = useScene();
  const pop = useSharedValue(POP_FROM);

  useEffect(() => {
    if (!shown) {
      pop.set(POP_FROM);
      return;
    }
    pop.set(
      withDelay(
        sceneChoreography.micPopDelay,
        withTiming(
          1,
          timingConfig(sceneChoreography.micPop, { easing: 'snap', reduceMotion: still }),
        ),
      ),
    );
  }, [pop, shown, still]);

  const popStyle = useAnimatedStyle(() => ({ transform: [{ scale: pop.get() }] }));
  const haloStyle = useAnimatedStyle(() => {
    const spread = (listening ? level.get() : 0) * MIC.halo;
    return { transform: [{ scale: (MIC.size + spread * 2) / MIC.size }] };
  });

  return (
    <Animated.View style={[{ width: MIC.size, height: MIC.size }, popStyle]}>
      <Animated.View
        style={[
          {
            position: 'absolute',
            inset: 0,
            borderRadius: MIC.size / 2,
            backgroundColor: withAlpha(color.primary, MIC.haloAlpha),
          },
          haloStyle,
        ]}
      />
      <Pressable
        haptic={hapticForInteraction.primaryAction}
        disabled={busy}
        accessibilityLabel={listening ? 'Done talking' : 'Speak'}
        accessibilityState={{ busy }}
        onPress={onPress}
        style={{
          width: MIC.size,
          height: MIC.size,
          borderRadius: MIC.size / 2,
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: [
            {
              offsetX: 0,
              offsetY: MIC.shadowY,
              blurRadius: MIC.shadowBlur,
              color: withAlpha(color.deep, MIC.shadowAlpha),
            },
          ],
        }}
      >
        <MicFill />
        <Icon
          name={listening ? 'check' : 'mic'}
          size="mic"
          weight="medium"
          color="onPrimaryStrong"
        />
      </Pressable>
    </Animated.View>
  );
}
