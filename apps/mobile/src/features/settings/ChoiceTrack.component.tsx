import {
  Pressable,
  Text,
  fixedColors,
  hapticForInteraction,
  playHaptic,
  pressScale,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
  withAlpha,
} from '@fibermax/design-system';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { settingsPaint } from './settings.styles';

export type Choice<Value extends string> = { value: Value; label: string; detail?: string };

type ChoiceTrackProps<Value extends string> = {
  choices: readonly Choice<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  accessibilityLabel: string;
  tall?: boolean;
};

const INSET = 2;
const HEIGHT = 38;
const TALL_HEIGHT = 48;
const MUTED_LABEL = 0.72;

function useThumb(index: number) {
  const reduceMotion = usePrefersReducedMotion();
  const position = useSharedValue(index);
  const squeeze = useSharedValue(1);
  useEffect(() => {
    position.set(withTiming(index, timingConfig('slide', { easing: 'slide', reduceMotion })));
  }, [index, position, reduceMotion]);
  const press = (down: boolean) => {
    squeeze.set(
      withTiming(down ? pressScale.button : 1, timingConfig('brief', { easing: 'cssEaseOut' })),
    );
  };
  return { position, squeeze, press };
}

type ThumbProps = { thumb: ReturnType<typeof useThumb>; segment: number; ready: boolean };

function Thumb({ thumb, segment, ready }: ThumbProps) {
  const theme = useTheme();
  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: thumb.position.get() * segment }, { scale: thumb.squeeze.get() }],
  }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: INSET,
          top: INSET,
          bottom: INSET,
          width: segment,
          opacity: ready ? 1 : 0,
          borderRadius: 999,
          backgroundColor: fixedColors.white,
          boxShadow: [
            { offsetX: 0, offsetY: 3, blurRadius: 8, color: withAlpha(theme.color.ink, 0.12) },
            {
              offsetX: 0,
              offsetY: 0,
              blurRadius: 0,
              spreadDistance: 0.5,
              color: withAlpha(theme.color.ink, 0.06),
            },
          ],
        },
        thumbStyle,
      ]}
    />
  );
}

type OptionProps<Value extends string> = {
  choice: Choice<Value>;
  selected: boolean;
  tall: boolean;
  onPress: () => void;
  onSqueeze: (down: boolean) => void;
};

function Option<Value extends string>({
  choice,
  selected,
  tall,
  onPress,
  onSqueeze,
}: OptionProps<Value>) {
  const theme = useTheme();
  return (
    <Pressable
      feedback="none"
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, selected }}
      accessibilityLabel={[choice.label, choice.detail].filter(Boolean).join(', ')}
      onPressIn={() => {
        onSqueeze(true);
      }}
      onPressOut={() => {
        onSqueeze(false);
      }}
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: tall ? TALL_HEIGHT : HEIGHT,
        paddingVertical: 5,
        paddingHorizontal: 4,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        variant="segmentLabel"
        emphasized={selected}
        align="center"
        ink={selected ? theme.color.deep : withAlpha(theme.color.ink, MUTED_LABEL)}
      >
        {choice.label}
      </Text>
      {choice.detail ? (
        <View style={{ marginTop: 2 }}>
          <Text variant="segmentDetail" color="mute" align="center">
            {choice.detail}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

export function ChoiceTrack<Value extends string>(props: ChoiceTrackProps<Value>) {
  const { choices, value, onChange, accessibilityLabel, tall = false } = props;
  const theme = useTheme();
  const paint = settingsPaint(theme);
  const [width, setWidth] = useState(0);
  const index = Math.max(
    0,
    choices.findIndex((choice) => choice.value === value),
  );
  const thumb = useThumb(index);
  const segment = (width - INSET * 2) / choices.length;
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={accessibilityLabel}
      onLayout={(event) => {
        setWidth(event.nativeEvent.layout.width);
      }}
      style={{
        flexDirection: 'row',
        padding: INSET,
        borderRadius: 999,
        backgroundColor: paint.track,
      }}
    >
      <Thumb thumb={thumb} segment={segment} ready={width > 0} />
      {choices.map((choice) => (
        <Option
          key={choice.value}
          choice={choice}
          selected={choice.value === value}
          tall={tall}
          onSqueeze={thumb.press}
          onPress={() => {
            if (choice.value === value) return;
            playHaptic(hapticForInteraction.selectionChange);
            onChange(choice.value);
          }}
        />
      ))}
    </View>
  );
}
