import type { TallyFood } from '@fibermax/api-contract';
import { Text, fixedColors, mascotSize, timingConfig, useTheme } from '@fibermax/design-system';
import { useEffect, useRef } from 'react';
import { View, useWindowDimensions } from 'react-native';
import type { LayoutRectangle } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { sceneLayout } from '../onboarding.motion';
import { useScene } from './scene.context';
import { TextGlow } from './TextGlow.component';
import type { SpokenWord } from './scene.types';
import { useFoodColor } from './useChipColor.hook';
import { useReveal } from './useReveal.hook';

const ABOVE_MAX = { headRoom: 28, highest: 64 } as const;
const WORD_IN = { fadeIn: 200, moveIn: 280, easing: 'bounce', out: 400 } as const;
const WORD_PAD = { top: 1, bottom: 2, side: 5, overlap: -3, gap: 7.75, radius: 14 } as const;

type WordProps = {
  word: SpokenWord;
  food: TallyFood | undefined;
  onLayout: (layout: LayoutRectangle) => void;
};

function Word({ word, food, onLayout }: WordProps) {
  const { look, still } = useScene();
  const { color } = useTheme();
  const chip = useFoodColor(food);
  const shown = !word.gone && !(look.picked && !word.hit);
  const { fade, move } = useReveal(shown, WORD_IN);
  const hit = useSharedValue(word.hit ? 1 : 0);

  useEffect(() => {
    hit.set(
      withTiming(word.hit ? 1 : 0, timingConfig(250, { easing: 'cssEase', reduceMotion: still })),
    );
  }, [hit, still, word.hit]);

  const style = useAnimatedStyle(() => ({
    opacity: word.gone ? 0 : fade.get(),
    backgroundColor: interpolateColor(hit.get(), [0, 1], ['transparent', chip]),
    transform: [{ translateY: 8 * (1 - move.get()) }, { scale: 0.96 + 0.04 * move.get() }],
  }));

  return (
    <Animated.View
      onLayout={({ nativeEvent }) => {
        onLayout(nativeEvent.layout);
      }}
      style={[
        {
          paddingTop: WORD_PAD.top,
          paddingBottom: WORD_PAD.bottom,
          paddingHorizontal: WORD_PAD.side,
          marginHorizontal: WORD_PAD.overlap,
          borderRadius: WORD_PAD.radius,
        },
        style,
      ]}
    >
      <Text variant="spokenWords" ink={word.hit ? fixedColors.white : color.text}>
        {word.text}
      </Text>
    </Animated.View>
  );
}

function useWordsBox() {
  const { height } = useWindowDimensions();
  const { sheet, ceiling } = useScene();
  return useAnimatedStyle(() => {
    if (ceiling.get() >= height) {
      return { top: sceneLayout.wordsTop, height: sceneLayout.wordsHeight };
    }
    const bottom = Math.min(
      sceneLayout.wordsTop + sceneLayout.wordsHeight,
      sheet.get() - mascotSize.regular + sceneLayout.maxFeet + ABOVE_MAX.headRoom,
    );
    const top = Math.max(
      ABOVE_MAX.highest,
      Math.min(sceneLayout.wordsTop, bottom - sceneLayout.wordsHeight),
    );
    return { top, height: Math.max(0, bottom - top) };
  });
}

export function SpokenWords({ foods }: { foods: readonly TallyFood[] }) {
  const { look, noteWord } = useScene();
  const rowRef = useRef({ x: 0, y: 0 });
  const box = useWordsBox();

  const remember = (word: SpokenWord, layout: LayoutRectangle) => {
    if (word.food === null) return;
    noteWord(word.food, {
      x: sceneLayout.wordsInset + rowRef.current.x + layout.x,
      y: sceneLayout.wordsTop + rowRef.current.y + layout.y,
      width: layout.width,
      height: layout.height,
    });
  };

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        {
          position: 'absolute',
          left: sceneLayout.wordsInset,
          right: sceneLayout.wordsInset,
          justifyContent: 'center',
        },
        box,
      ]}
    >
      <View
        onLayout={({ nativeEvent }) => {
          rowRef.current = { x: nativeEvent.layout.x, y: nativeEvent.layout.y };
        }}
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: WORD_PAD.gap,
        }}
      >
        {look.words.length ? <TextGlow /> : null}
        {look.words.map((word) => (
          <Word
            key={word.key}
            word={word}
            food={word.food === null ? undefined : foods[word.food]}
            onLayout={(layout) => {
              remember(word, layout);
            }}
          />
        ))}
      </View>
    </Animated.View>
  );
}
