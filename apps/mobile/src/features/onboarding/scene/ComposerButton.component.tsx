import {
  Icon,
  Pressable,
  hapticForInteraction,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useScene } from './scene.context';

export type ComposerMode = 'mic' | 'listening' | 'send';

type ComposerButtonProps = {
  mode: ComposerMode;
  disabled: boolean;
  onPress: () => void;
};

const BUTTON = { size: 44, halo: 9, haloAlpha: 0.32, disabledFade: 0.4 } as const;
const LABEL = { mic: 'Speak', listening: 'Done talking', send: 'Feed Max' } as const;
const GLYPH = { mic: 'mic', listening: 'check', send: 'arrow-up' } as const;

function MicFill() {
  const { color } = useTheme();
  return (
    <Svg width={BUTTON.size} height={BUTTON.size}>
      <Defs>
        <LinearGradient id="onboarding-mic" x1="0" y1="0" x2="1" y2="1">
          <Stop offset={0} stopColor={color.primary} />
          <Stop offset={1} stopColor={color.deep} />
        </LinearGradient>
      </Defs>
      <Rect width={BUTTON.size} height={BUTTON.size} fill="url(#onboarding-mic)" />
    </Svg>
  );
}

export function ComposerButton({ mode, disabled, onPress }: ComposerButtonProps) {
  const { color } = useTheme();
  const { level } = useScene();
  const listening = mode === 'listening';
  const haloStyle = useAnimatedStyle(() => {
    const spread = (listening ? level.get() : 0) * BUTTON.halo;
    return { transform: [{ scale: (BUTTON.size + spread * 2) / BUTTON.size }] };
  });
  const round = { width: BUTTON.size, height: BUTTON.size, borderRadius: BUTTON.size / 2 };

  return (
    <View style={[round, { opacity: disabled ? BUTTON.disabledFade : 1 }]}>
      <Animated.View
        style={[
          round,
          { position: 'absolute', backgroundColor: withAlpha(color.primary, BUTTON.haloAlpha) },
          haloStyle,
        ]}
      />
      <Pressable
        haptic={hapticForInteraction.primaryAction}
        disabled={disabled}
        accessibilityLabel={LABEL[mode]}
        accessibilityState={{ disabled }}
        onPress={onPress}
        style={[
          round,
          {
            overflow: 'hidden',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: color.text,
          },
        ]}
      >
        {mode === 'send' ? null : (
          <View style={{ position: 'absolute', inset: 0 }}>
            <MicFill />
          </View>
        )}
        <Icon
          name={GLYPH[mode]}
          size="lg"
          weight="medium"
          color={mode === 'send' ? 'surfaceRaised' : 'onPrimaryStrong'}
        />
      </Pressable>
    </View>
  );
}
