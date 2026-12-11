import {
  Icon,
  Pressable,
  Text,
  hapticForInteraction,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useScene } from './scene.context';
import { useFedColors } from './useFedColors.hook';

export type ComposerMode = 'mic' | 'listening' | 'send' | 'next';

type ComposerButtonProps = {
  mode: ComposerMode;
  disabled: boolean;
  onPress: () => void;
};

const BUTTON = { size: 46, halo: 9, haloAlpha: 0.3, disabledFade: 0.4, nextPad: 20 } as const;
const BREATH = { ms: 1700, reach: 3.5 } as const;
const GLOW = { y: 4, blur: 10, alpha: 0.38 } as const;
const LABEL = { mic: 'Speak', listening: 'Done talking', send: 'Feed Max', next: 'Next' } as const;
const GLYPH = { mic: 'mic', listening: 'check', send: 'arrow-up' } as const;

function MicFill() {
  const fed = useFedColors();
  return (
    <Svg width={BUTTON.size} height={BUTTON.size}>
      <Defs>
        <LinearGradient id="onboarding-mic" x1="0" y1="0" x2="1" y2="1">
          <Stop offset={0} stopColor={fed.brand} />
          <Stop offset={1} stopColor={fed.deep} />
        </LinearGradient>
      </Defs>
      <Rect width={BUTTON.size} height={BUTTON.size} fill="url(#onboarding-mic)" />
    </Svg>
  );
}

function useHalo(mode: ComposerMode, resting: boolean) {
  const { level } = useScene();
  const reduceMotion = usePrefersReducedMotion();
  const breath = useSharedValue(0);
  const breathing = mode === 'mic' && resting && !reduceMotion;
  useEffect(() => {
    if (!breathing) {
      cancelAnimation(breath);
      breath.set(withTiming(0, { duration: 200 }));
      return;
    }
    breath.set(
      withRepeat(
        withTiming(1, { duration: BREATH.ms, easing: Easing.inOut(Easing.sin) }),
        -1,
        true,
      ),
    );
  }, [breath, breathing]);
  const listening = mode === 'listening';
  return useAnimatedStyle(() => {
    const spread = listening ? level.get() * BUTTON.halo : breath.get() * BREATH.reach;
    return { transform: [{ scale: (BUTTON.size + spread * 2) / BUTTON.size }] };
  });
}

export function ComposerButton({ mode, disabled, onPress }: ComposerButtonProps) {
  const { color } = useTheme();
  const fed = useFedColors();
  const haloStyle = useHalo(mode, !disabled);
  const voice = mode === 'mic' || mode === 'listening';
  const shape = {
    minWidth: BUTTON.size,
    height: BUTTON.size,
    borderRadius: BUTTON.size / 2,
  };
  const round = { ...shape, width: BUTTON.size };

  return (
    <View style={[shape, { opacity: disabled ? BUTTON.disabledFade : 1 }]}>
      {voice ? (
        <Animated.View
          style={[
            round,
            { position: 'absolute', backgroundColor: withAlpha(fed.brand, BUTTON.haloAlpha) },
            haloStyle,
          ]}
        />
      ) : null}
      <Pressable
        haptic={hapticForInteraction.primaryAction}
        disabled={disabled}
        accessibilityLabel={LABEL[mode]}
        accessibilityState={{ disabled }}
        onPress={onPress}
        style={[
          shape,
          {
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: mode === 'next' ? BUTTON.nextPad : 0,
            backgroundColor: voice ? fed.deep : color.text,
            boxShadow: voice
              ? [
                  {
                    offsetX: 0,
                    offsetY: GLOW.y,
                    blurRadius: GLOW.blur,
                    color: withAlpha(fed.deep, GLOW.alpha),
                  },
                ]
              : [],
          },
        ]}
      >
        {voice ? (
          <View style={[round, { position: 'absolute', overflow: 'hidden' }]}>
            <MicFill />
          </View>
        ) : null}
        {mode === 'next' ? (
          <Text variant="sceneBubble" ink={color.surfaceRaised}>
            Next
          </Text>
        ) : (
          <Icon
            name={GLYPH[mode]}
            size="lg"
            weight="medium"
            ink={voice ? color.surfaceRaised : undefined}
            color="surfaceRaised"
          />
        )}
      </Pressable>
    </View>
  );
}
