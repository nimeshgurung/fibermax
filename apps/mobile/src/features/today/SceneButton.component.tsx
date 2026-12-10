import {
  Icon,
  Pressable,
  Text,
  fixedColors,
  radius,
  sceneColors,
  withAlpha,
} from '@fibermax/design-system';
import type { IconName } from '@fibermax/design-system';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { AnimatedStyle, SharedValue } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { sceneMeasure } from './today-scene.constants';
import { useSceneInk } from './useSceneInk.hook';
import type { SceneInk } from './useSceneInk.hook';

export type SceneButtonMode = 'gradient' | 'plain' | 'shutter';

type SceneButtonProps = {
  icon: IconName;
  label: string;
  mode: SceneButtonMode;
  onPress: () => void;
  style: AnimatedStyle<ViewStyle>;
  labelStyle: AnimatedStyle<ViewStyle>;
  hidden?: boolean;
  dimmed?: boolean;
  voice?: Voice;
};

export type Voice = { amp: SharedValue<number>; live: SharedValue<number> };

const SIZE = sceneMeasure.button;
const LABEL_SPAN = 60;
const LABEL_TOP = 65;
const LABEL_FILL = 0.86;
const PLAIN_SHADOW = 0.12;
const DEEP_SHADOW = 0.35;
const SHUTTER_RING = 4;
const SHUTTER_CORE = 44;
const DIMMED = 0.35;
const GRADIENT_ID = 'scene-button-gradient';
const RING_REACH = 16;
const RING_ALPHA = 0.3;

function VoiceRing({ voice, ink }: { voice: Voice; ink: SceneInk }) {
  const style = useAnimatedStyle(() => {
    const reach = voice.live.get() ? voice.amp.get() * RING_REACH : 0;
    return { transform: [{ scale: (SIZE + reach * 2) / SIZE }] };
  });
  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.ring, { backgroundColor: withAlpha(ink.brand, RING_ALPHA) }, style]}
    />
  );
}

function Disc({ mode, ink }: { mode: SceneButtonMode; ink: SceneInk }) {
  if (mode === 'shutter') {
    return (
      <View
        style={[
          StyleSheet.absoluteFill,
          styles.centre,
          { borderRadius: radius.full, borderWidth: SHUTTER_RING, borderColor: fixedColors.white },
        ]}
      >
        <View
          style={{
            width: SHUTTER_CORE,
            height: SHUTTER_CORE,
            borderRadius: radius.full,
            backgroundColor: fixedColors.white,
          }}
        />
      </View>
    );
  }
  if (mode === 'plain') {
    return (
      <View
        style={[
          StyleSheet.absoluteFill,
          { borderRadius: radius.full, backgroundColor: fixedColors.white },
        ]}
      />
    );
  }
  return (
    <Svg style={StyleSheet.absoluteFill} width={SIZE} height={SIZE}>
      <Defs>
        <LinearGradient id={GRADIENT_ID} x1="0" y1="0" x2="1" y2="1">
          <Stop offset={0} stopColor={ink.brand} />
          <Stop offset={1} stopColor={ink.deep} />
        </LinearGradient>
      </Defs>
      <Circle cx={SIZE / 2} cy={SIZE / 2} r={SIZE / 2} fill={`url(#${GRADIENT_ID})`} />
    </Svg>
  );
}

function discShadow(mode: SceneButtonMode, ink: SceneInk) {
  if (mode === 'shutter') return [];
  if (mode === 'gradient') {
    return [{ offsetX: 0, offsetY: 10, blurRadius: 22, color: withAlpha(ink.deep, DEEP_SHADOW) }];
  }
  return [
    {
      offsetX: 0,
      offsetY: 8,
      blurRadius: 20,
      color: withAlpha(sceneColors.warmShadow, PLAIN_SHADOW),
    },
  ];
}

function presence(hidden: boolean, dimmed: boolean) {
  if (hidden) return { opacity: 0, touches: 'none' as const };
  if (dimmed) return { opacity: DIMMED, touches: 'none' as const };
  return { opacity: 1, touches: 'box-none' as const };
}

function iconInk(mode: SceneButtonMode, ink: SceneInk): string | null {
  if (mode === 'shutter') return null;
  return mode === 'gradient' ? fixedColors.white : ink.deep;
}

export function SceneButton(props: SceneButtonProps) {
  const { icon, label, mode, onPress, style, labelStyle, voice } = props;
  const { hidden = false, dimmed = false } = props;
  const ink = useSceneInk();
  const shown = presence(hidden, dimmed);
  const tone = iconInk(mode, ink);
  return (
    <Animated.View
      pointerEvents={shown.touches}
      style={[styles.anchor, { opacity: shown.opacity }, style]}
    >
      {voice ? <VoiceRing voice={voice} ink={ink} /> : null}
      <Pressable
        feedback="icon"
        accessibilityLabel={label}
        onPress={onPress}
        style={[styles.disc, styles.centre, { boxShadow: discShadow(mode, ink) }]}
      >
        <Disc mode={mode} ink={ink} />
        {tone ? <Icon name={icon} size="action" ink={tone} /> : null}
      </Pressable>
      <Animated.View pointerEvents="none" style={[styles.labelRow, labelStyle]}>
        <View style={[styles.label, { backgroundColor: withAlpha(fixedColors.white, LABEL_FILL) }]}>
          <Text variant="sceneLabel" ink={ink.ink} numberOfLines={1}>
            {label}
          </Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: SIZE,
    height: SIZE,
    transformOrigin: 'left top',
  },
  disc: { width: SIZE, height: SIZE, borderRadius: radius.full },
  ring: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: SIZE,
    height: SIZE,
    borderRadius: radius.full,
  },
  centre: { alignItems: 'center', justifyContent: 'center' },
  labelRow: {
    position: 'absolute',
    top: LABEL_TOP,
    left: -LABEL_SPAN,
    right: -LABEL_SPAN,
    alignItems: 'center',
  },
  label: {
    paddingVertical: 4,
    paddingHorizontal: 9,
    borderRadius: radius.full,
  },
});
