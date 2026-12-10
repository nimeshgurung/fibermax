import { Text, feedingBeats, useBump, withApproach } from '@fibermax/design-system';
import { useEffect, useRef, useState } from 'react';
import type { ComponentRef, RefObject } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { sceneMeasure } from './today-scene.constants';
import { sceneLayout } from './today-scene.utils';
import { TodaySquiggle } from './TodaySquiggle.component';
import { useSceneInk } from './useSceneInk.hook';

type TodaySheetHeadProps = {
  title: string;
  plants: number;
  grams: number;
  goal: number;
  bumps: number;
  sheetTop: SharedValue<number>;
  counterRef: RefObject<ComponentRef<typeof View> | null>;
};

const COUNT_RATE = 5;
const COUNT_SETTLE = 0.04;
const BUMP_PEAK = 1.22;
const PROGRESS_GAP = 13;

function useShownGrams(grams: number) {
  const shown = useSharedValue(grams);
  const [rounded, setRounded] = useState(Math.round(grams));
  useEffect(() => {
    if (Math.abs(grams - shown.get()) < COUNT_SETTLE) return;
    shown.set(withApproach(grams, COUNT_RATE, COUNT_SETTLE));
  }, [grams, shown]);
  useAnimatedReaction(
    () => Math.round(shown.get()),
    (now, before) => {
      if (now !== before) scheduleOnRN(setRounded, now);
    },
  );
  return { shown, rounded };
}

export function TodaySheetHead(props: TodaySheetHeadProps) {
  const { title, plants, grams, goal, bumps, sheetTop, counterRef } = props;
  const ink = useSceneInk();
  const { width } = useWindowDimensions();
  const { shown, rounded } = useShownGrams(grams);
  const { style: bumpStyle, bump } = useBump(BUMP_PEAK, feedingBeats.bump, 'snap');
  const seenRef = useRef(bumps);
  useEffect(() => {
    if (bumps !== seenRef.current) bump();
    seenRef.current = bumps;
  }, [bump, bumps]);
  const headStyle = useAnimatedStyle(() => {
    const { eased } = sceneLayout(sheetTop.get(), width);
    return {
      marginLeft: eased * sceneMeasure.headIndent,
      marginRight: eased * sceneMeasure.headIndentRight,
      paddingTop: eased * sceneMeasure.headDrop,
    };
  });
  const progressStyle = useAnimatedStyle(() => ({
    marginTop: PROGRESS_GAP + sceneLayout(sheetTop.get(), width).eased * sceneMeasure.progressDrop,
  }));
  return (
    <View>
      <Animated.View style={headStyle}>
        <View style={styles.meta}>
          <Text variant="sheetMeta" ink={ink.ink}>
            {title}
          </Text>
          <Text variant="sheetMetaSoft" ink={ink.mute}>
            {plants === 1 ? '1 plant' : `${plants} plants`}
          </Text>
        </View>
        <View
          accessible
          accessibilityRole="text"
          accessibilityLabel="Fibre"
          accessibilityValue={{ text: `${Math.round(grams)} of ${goal} grams` }}
          style={styles.count}
        >
          <Animated.View ref={counterRef} collapsable={false} style={bumpStyle}>
            <Text variant="fibreCount" ink={ink.deep} tabularNumbers>
              {String(rounded)}
            </Text>
          </Animated.View>
          <Text variant="fibreGoal" ink={ink.mute} numberOfLines={1}>
            {`g of ${goal} g fibre`}
          </Text>
        </View>
      </Animated.View>
      <Animated.View style={progressStyle}>
        <TodaySquiggle shown={shown} goal={goal} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  meta: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  count: { flexDirection: 'row', alignItems: 'baseline', gap: 7, marginTop: 5 },
});
