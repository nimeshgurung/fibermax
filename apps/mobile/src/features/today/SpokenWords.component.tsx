import { Text, fixedColors, radius, timingConfig, useTheme } from '@fibermax/design-system';
import { useEffect } from 'react';
import type { ComponentRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

type ViewHandle = ComponentRef<typeof View>;

export type SpokenWord = { key: string; text: string; fill: string | null; hidden: boolean };

type SpokenWordsProps = {
  words: readonly SpokenWord[];
  picked: boolean;
  onWordRef: (index: number, view: ViewHandle | null) => void;
};

const AREA = { left: 26, top: 132, height: 360 } as const;
const RISE = 8;
const START_SCALE = 0.96;
const FADE_IN = 200;
const MOVE_IN = 280;
const FADE_OUT = 400;

function Word({
  item,
  picked,
  onRef,
}: {
  item: SpokenWord;
  picked: boolean;
  onRef: (view: ViewHandle | null) => void;
}) {
  const { color } = useTheme();
  const shown = useSharedValue(0);
  const moved = useSharedValue(0);
  const gone = picked && !item.fill;
  useEffect(() => {
    shown.set(
      withTiming(gone ? 0 : 1, timingConfig(gone ? FADE_OUT : FADE_IN, { easing: 'cssEase' })),
    );
    moved.set(withTiming(1, timingConfig(MOVE_IN, { easing: 'bounce' })));
  }, [gone, moved, shown]);
  const hidden = item.hidden;
  const style = useAnimatedStyle(() => ({
    opacity: hidden ? 0 : shown.get(),
    transform: [
      { translateY: RISE * (1 - moved.get()) },
      { scale: START_SCALE + (1 - START_SCALE) * moved.get() },
    ],
  }));
  return (
    <Animated.View
      ref={onRef}
      collapsable={false}
      style={[styles.word, { backgroundColor: item.fill ?? 'transparent' }, style]}
    >
      <Text variant="spoken" ink={item.fill ? fixedColors.white : color.ink}>
        {item.text}
      </Text>
    </Animated.View>
  );
}

export function SpokenWords({ words, picked, onWordRef }: SpokenWordsProps) {
  return (
    <View pointerEvents="none" style={styles.area} accessibilityLiveRegion="polite">
      {words.map((item, index) => (
        <Word
          key={item.key}
          item={item}
          picked={picked}
          onRef={(view) => {
            onWordRef(index, view);
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  area: {
    position: 'absolute',
    left: AREA.left,
    right: AREA.left,
    top: AREA.top,
    height: AREA.height,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignContent: 'center',
    rowGap: 6,
    columnGap: 3,
  },
  word: { paddingTop: 1, paddingBottom: 2, paddingHorizontal: 8, borderRadius: radius.md },
});
