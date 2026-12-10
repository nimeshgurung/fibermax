import {
  Pressable,
  Text,
  choreography,
  fixedColors,
  islandColors,
  timingConfig,
  usePrefersReducedMotion,
  useTheme,
} from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { Bloat, CardActions } from './ask-max.types';
import { gutAnswer } from './ask-max.utils';
import { CardBody, CardHead, CardSub, CardTop, white } from './CardParts.component';

const choices: readonly { value: Bloat; label: string; bubbles: readonly number[] }[] = [
  { value: 'none', label: 'None', bubbles: [8] },
  { value: 'a bit', label: 'A bit', bubbles: [8, 11] },
  { value: 'lots', label: 'Lots', bubbles: [8, 11, 7] },
];

const MULL_DIM = 0.42;
const TAKEN = 1.04;
const PASSED = 0.35;

function Bubbles({ sizes, ink, faint }: { sizes: readonly number[]; ink: string; faint: boolean }) {
  return (
    <View style={{ height: 16, flexDirection: 'row', alignItems: 'flex-end', gap: 3 }}>
      {sizes.map((size, index) => (
        <View
          key={size}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            marginBottom: index === 2 ? 8 : 0,
            opacity: faint ? 0.3 : 0.85,
            boxShadow: [
              {
                offsetX: 0,
                offsetY: 0,
                blurRadius: 0,
                spreadDistance: 1.8,
                color: ink,
                inset: true,
              },
            ],
          }}
        />
      ))}
    </View>
  );
}

type ChipProps = {
  choice: (typeof choices)[number];
  picked: Bloat | null;
  onPick: (value: Bloat) => void;
};

function Chip({ choice, picked, onPick }: ChipProps) {
  const { palette } = useTheme();
  const reduceMotion = usePrefersReducedMotion();
  const on = picked === choice.value;
  const scale = useSharedValue(1);
  const fade = useSharedValue(1);
  useEffect(() => {
    scale.set(withTiming(on ? TAKEN : 1, timingConfig(300, { easing: 'snap', reduceMotion })));
    fade.set(
      withTiming(
        picked && !on ? PASSED : 1,
        timingConfig(250, { easing: 'cssEase', reduceMotion }),
      ),
    );
  }, [fade, on, picked, reduceMotion, scale]);
  const style = useAnimatedStyle(() => ({
    opacity: fade.get(),
    transform: [{ scale: scale.get() }],
  }));
  const ink = on ? islandColors.onAccent : fixedColors.white;
  return (
    <Animated.View style={[{ flex: 1 }, style]}>
      <Pressable
        feedback="tile"
        disabled={picked !== null}
        accessibilityRole="button"
        accessibilityLabel={choice.label}
        accessibilityState={{ selected: on, disabled: picked !== null }}
        onPress={() => {
          onPick(choice.value);
        }}
        style={{
          height: 76,
          borderRadius: 24,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 7,
          backgroundColor: on ? palette.swatch : white(0.1),
        }}
      >
        <Bubbles sizes={choice.bubbles} ink={ink} faint={choice.value === 'none'} />
        <Text variant="islandChip" ink={ink}>
          {choice.label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

function useMull(actions: CardActions) {
  const reduceMotion = usePrefersReducedMotion();
  const [picked, setPicked] = useState<Bloat | null>(null);
  const [mulling, setMulling] = useState(false);
  const dim = useSharedValue(1);
  const tag = useSharedValue(1);
  const liveRef = useRef(true);
  const gone = () => !liveRef.current;
  useEffect(
    () => () => {
      liveRef.current = false;
    },
    [],
  );
  const later = (ms: number) =>
    new Promise((resolve) => setTimeout(resolve, reduceMotion ? 0 : ms));
  const pick = async (value: Bloat) => {
    setPicked(value);
    await later(choreography.answerLead);
    if (gone()) return;
    tag.set(withTiming(0, timingConfig(choreography.tagFade, { easing: 'cssEase', reduceMotion })));
    await later(choreography.tagFade);
    if (gone()) return;
    setMulling(true);
    tag.set(withTiming(1, timingConfig(choreography.tagFade, { easing: 'cssEase', reduceMotion })));
    dim.set(withTiming(MULL_DIM, timingConfig(300, { easing: 'cssEase', reduceMotion })));
    await later(choreography.mull);
    if (gone()) return;
    actions.morph(gutAnswer(value, actions.plan, actions.week));
  };
  const dimStyle = useAnimatedStyle(() => ({ opacity: dim.get() }));
  const tagStyle = useAnimatedStyle(() => ({ opacity: tag.get() }));
  return { picked, mulling, pick, dimStyle, tagStyle };
}

export function GutCard({ actions }: { actions: CardActions }) {
  const mull = useMull(actions);
  return (
    <CardBody>
      <CardTop tag="Gut check" mulling={mull.mulling} tagStyle={mull.tagStyle} />
      <Animated.View style={mull.dimStyle}>
        <CardHead>Any bloating this week?</CardHead>
        <CardSub>More fibre can take some getting used to. This helps me pace your tweaks.</CardSub>
      </Animated.View>
      <View style={{ marginTop: 16, flexDirection: 'row', gap: 8 }}>
        {choices.map((choice) => (
          <Chip
            key={choice.value}
            choice={choice}
            picked={mull.picked}
            onPick={(value) => {
              void mull.pick(value);
            }}
          />
        ))}
      </View>
    </CardBody>
  );
}
