import {
  Icon,
  Pressable,
  Text,
  duration,
  fixedColors,
  hapticForInteraction,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { AccessibilityInfo, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SettingsLine } from './SettingsLine.component';
import { settingsPaint } from './settings.styles';
import { exactHeight } from './settings.utils';

type Phase = 'closed' | 'asking' | 'done';

const INDENT = 56;
const BUTTON_HEIGHT = 36;
const DONE_ICON = 18;
const PROMPT = 'This clears what you logged today. Your plan stays as it is.';
const DONE = 'Done. Today is fresh.';

function useButtonTone(primary: boolean) {
  const theme = useTheme();
  const { color } = theme;
  const paint = settingsPaint(theme);
  const tones = {
    primary: {
      fill: color.deep,
      ink: fixedColors.white,
      haptic: hapticForInteraction.destructiveConfirm,
      shadow: [{ offsetX: 0, offsetY: 4, blurRadius: 12, color: withAlpha(color.deep, 0.35) }],
    },
    quiet: { fill: paint.track, ink: color.ink, haptic: undefined, shadow: undefined },
  };
  return tones[primary ? 'primary' : 'quiet'];
}

type ConfirmButtonProps = { label: string; primary: boolean; onPress: () => void };

function ConfirmButton({ label, primary, onPress }: ConfirmButtonProps) {
  const tone = useButtonTone(primary);
  return (
    <Pressable
      onPress={onPress}
      haptic={tone.haptic}
      style={{
        height: BUTTON_HEIGHT,
        paddingHorizontal: 16,
        borderRadius: BUTTON_HEIGHT / 2,
        justifyContent: 'center',
        backgroundColor: tone.fill,
        boxShadow: tone.shadow,
      }}
    >
      <Text variant="confirmButton" ink={tone.ink}>
        {label}
      </Text>
    </Pressable>
  );
}

function useReveal(open: boolean) {
  const reduceMotion = usePrefersReducedMotion();
  const [content, setContent] = useState(0);
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.set(
      withTiming(Number(open), timingConfig('reveal', { easing: 'reveal', reduceMotion })),
    );
  }, [open, progress, reduceMotion]);
  const style = useAnimatedStyle(() => {
    const shown = progress.get();
    return {
      height: shown >= 1 ? 'auto' : Math.max(0, shown * content),
      overflow: 'hidden',
    };
  });
  return { style, measure: setContent };
}

export function ResetConfirm({ onConfirm }: { onConfirm: () => void }) {
  const [phase, setPhase] = useState<Phase>('closed');
  const [shown, setShown] = useState<Phase>('asking');
  const reveal = useReveal(phase !== 'closed');

  useEffect(() => {
    if (phase !== 'done') return undefined;
    const timer = setTimeout(() => {
      setPhase('closed');
    }, duration.hold);
    return () => {
      clearTimeout(timer);
    };
  }, [phase]);

  const open = (next: Phase) => {
    setPhase(next);
    if (next !== 'closed') setShown(next);
  };

  return (
    <>
      <SettingsLine
        separated
        icon="sunrise"
        title="Reset today’s demo data"
        subtitle="Start today from just the toast"
        expanded={phase !== 'closed'}
        onPress={() => {
          open(phase === 'closed' ? 'asking' : 'closed');
          if (phase === 'closed') AccessibilityInfo.announceForAccessibility(PROMPT);
        }}
      />
      <Animated.View style={reveal.style}>
        <View
          onLayout={(event) => {
            reveal.measure(exactHeight(event));
          }}
        >
          {shown === 'done' ? (
            <DoneLine />
          ) : (
            <AskLines
              onGo={() => {
                onConfirm();
                open('done');
                AccessibilityInfo.announceForAccessibility(DONE);
              }}
              onKeep={() => {
                open('closed');
              }}
            />
          )}
        </View>
      </Animated.View>
    </>
  );
}

function AskLines({ onGo, onKeep }: { onGo: () => void; onKeep: () => void }) {
  return (
    <View>
      <View style={{ paddingLeft: INDENT, paddingRight: 16 }}>
        <Text variant="confirmText" color="mute">
          {PROMPT}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          gap: 8,
          paddingTop: 11,
          paddingRight: 14,
          paddingBottom: 14,
          paddingLeft: INDENT,
        }}
      >
        <ConfirmButton label="Reset today" primary onPress={onGo} />
        <ConfirmButton label="Keep it" primary={false} onPress={onKeep} />
      </View>
    </View>
  );
}

function DoneLine() {
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        paddingRight: 16,
        paddingLeft: INDENT,
      }}
    >
      <View
        style={{
          width: DONE_ICON,
          height: DONE_ICON,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <View style={{ transform: [{ scale: DONE_ICON / 20 }] }}>
          <Icon name="check" size="md" color="mute" />
        </View>
      </View>
      <Text variant="confirmText" color="mute">
        {DONE}
      </Text>
    </View>
  );
}
