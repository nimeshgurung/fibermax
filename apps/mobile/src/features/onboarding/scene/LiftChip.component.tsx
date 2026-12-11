import type { TallyFood } from '@fibermax/api-contract';
import { Text, fixedColors, withAlpha } from '@fibermax/design-system';
import { useImperativeHandle, useRef } from 'react';
import type { Ref } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import { chipFrame, chipMove, hiddenChip } from './chip-frame.utils';
import type { ChipPath } from './chip-frame.utils';
import { useScene } from './scene.context';
import type { ChipHandle, ScenePlace } from './scene.types';
import { placedBox, tween } from './tween.utils';
import { useFoodColor } from './useChipColor.hook';

type LiftChipProps = {
  food: TallyFood;
  ref: Ref<ChipHandle>;
};

const WORD_SIZE = 31;
const CHIP_SIZE = 16;
const LABEL_PAD = 30;
const RISE_MS = 130;
const LIFT_MS = 440;
const PULSE_MS = 320;
const FADE_MS = 300;
const EAT_MS = 420;
const SHADOW = { y: 6, blur: 16, alpha: 0.22 } as const;
const ROOM = 1000;

const styles = StyleSheet.create({
  measure: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    width: ROOM,
    marginLeft: -ROOM / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

function useChipMoves(labelWidth: () => number) {
  const { still } = useScene();
  const driver = useSharedValue(1);
  const path = useSharedValue<ChipPath>(hiddenChip);
  const restRef = useRef<ScenePlace>({ x: 0, y: 0, k: 1, rot: 0 });

  const go = (change: Partial<ChipPath>, to: ScenePlace, ms: number) => {
    path.set({
      ...path.get(),
      ...change,
      x1: to.x,
      y1: to.y,
      k1: to.k,
      r1: to.rot,
      w1: labelWidth(),
    });
    restRef.current = to;
    return tween(driver, ms, still);
  };

  const handle: ChipHandle = {
    lift: async (from, to) => {
      const k0 = WORD_SIZE / CHIP_SIZE;
      const x0 = from.x + from.width / 2;
      const y0 = from.y + from.height / 2;
      const start = { x0, y0, k0, w0: from.width / k0, h0: from.height / k0, r0: 0 };
      await go({ ...start, move: chipMove.rise }, to, RISE_MS);
      await go({ ...start, move: chipMove.lift }, to, LIFT_MS);
    },
    move: (to, ms) => {
      const at = restRef.current;
      return go({ move: chipMove.move, x0: at.x, y0: at.y, k0: at.k, r0: at.rot }, to, ms);
    },
    eat: (mouth) => {
      const at = restRef.current;
      return go(
        { move: chipMove.eat, x0: at.x, y0: at.y, k0: at.k, r0: at.rot },
        { ...mouth, k: 1, rot: 0 },
        EAT_MS,
      );
    },
    pulse: () => go({ move: chipMove.pulse }, restRef.current, PULSE_MS),
    fade: () => go({ move: chipMove.fade }, restRef.current, FADE_MS),
    place: () => restRef.current,
    width: labelWidth,
  };
  return { driver, path, handle };
}

export function LiftChip({ food, ref }: LiftChipProps) {
  const ink = useFoodColor(food);
  const widthRef = useRef(0);
  const { driver, path, handle } = useChipMoves(() => widthRef.current);
  useImperativeHandle(ref, () => handle);

  const frame = useDerivedValue(() => chipFrame(path.get(), driver.get()));
  const boxStyle = useAnimatedStyle(() => {
    const f = frame.get();
    return placedBox(f, f.h / 2, f.opacity);
  });
  const wordStyle = useAnimatedStyle(() => ({ opacity: frame.get().word }));
  const labelStyle = useAnimatedStyle(() => ({ opacity: frame.get().label }));

  return (
    <Animated.View
      accessible
      accessibilityLabel={`${food.label}, ${food.grams} grams`}
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: ink,
          boxShadow: [
            {
              offsetX: 0,
              offsetY: SHADOW.y,
              blurRadius: SHADOW.blur,
              color: withAlpha(fixedColors.plumShadow, SHADOW.alpha),
            },
          ],
        },
        boxStyle,
      ]}
    >
      <Animated.View style={[styles.measure, wordStyle]}>
        <Text variant="chipWord" ink={fixedColors.white} numberOfLines={1}>
          {food.words}
        </Text>
      </Animated.View>
      <Animated.View style={[styles.measure, labelStyle]}>
        <View
          onLayout={({ nativeEvent }) => {
            widthRef.current = nativeEvent.layout.width + LABEL_PAD;
          }}
          style={{ flexDirection: 'row', alignItems: 'baseline' }}
        >
          <Text variant="chipLabel" ink={fixedColors.white} numberOfLines={1}>
            {food.label}
          </Text>
          <View style={{ marginLeft: 6, opacity: 0.86 }}>
            <Text variant="chipGrams" ink={fixedColors.white}>{`${food.grams} g`}</Text>
          </View>
        </View>
      </Animated.View>
    </Animated.View>
  );
}
