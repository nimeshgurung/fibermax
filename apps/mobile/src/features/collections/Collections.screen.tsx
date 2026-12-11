import {
  SegmentedControl,
  nextFrame,
  TabScreen,
  ThemeScope,
  Text,
  timingConfig,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import type { SegmentOption } from '@fibermax/design-system';
import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { HeaderBlur, SettingsButton, useAskPillCollapse } from '@/shared/navigation';
import { useWeekPlants } from '@/shared/plants';
import { collectionSets, collectionsCopy } from './collections.data';
import { paneSlide } from './collections.motion';
import type { CollectionsPane } from './collections.types';
import { collect } from './collections.utils';
import { FoodsHero } from './FoodsHero.component';
import { SetCard } from './SetCard.component';
import { useNewSincePreviousVisit } from './useNewSincePreviousVisit.hook';

const paneOptions: readonly SegmentOption<CollectionsPane>[] = [
  { value: 'foods', label: 'Foods' },
  { value: 'sets', label: 'Sets' },
];
const CONTENT_TOP = 150;

function usePaneSlide() {
  const reduceMotion = usePrefersReducedMotion();
  const [pane, setPane] = useState<CollectionsPane>('foods');
  const shift = useSharedValue(0);
  const opacity = useSharedValue(1);
  const settledRef = useRef(pane);
  const style = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ translateX: shift.get() }],
  }));
  useLayoutEffect(() => {
    if (pane === settledRef.current) return undefined;
    settledRef.current = pane;
    if (reduceMotion) return undefined;
    const timing = timingConfig(paneSlide.play.length, { easing: paneSlide.play.easing });
    shift.set(pane === 'sets' ? paneSlide.shift : -paneSlide.shift);
    opacity.set(0);
    return nextFrame(() => {
      shift.set(withTiming(0, timing));
      opacity.set(withTiming(1, timing));
    });
  }, [opacity, pane, reduceMotion, shift]);
  return { pane, choose: setPane, style };
}

function SetsPane(props: {
  collected: ReturnType<typeof collect>;
  openKey: string | null;
  onOpen: (key: string | null) => void;
  popDelays: ReadonlyMap<string, number>;
}) {
  return (
    <>
      <View style={{ marginHorizontal: 6, marginBottom: 2 }}>
        <Text variant="footnote" color="mute" size={13} leading={17.55}>
          {collectionsCopy.setsLede}
        </Text>
      </View>
      {collectionSets.map((set) => (
        <SetCard key={set.id} set={set} {...props} />
      ))}
      <View style={{ marginTop: 4, marginHorizontal: 8 }}>
        <Text variant="footnote" color="mute" align="center" size={12} leading={16.8}>
          {collectionsCopy.setsFoot}
        </Text>
      </View>
    </>
  );
}

export function CollectionsScreen() {
  const { week, weekBeforeLogging } = useWeekPlants();
  const collected = useMemo(() => collect(week), [week]);
  const [collectedAtStart] = useState(() => collect(weekBeforeLogging));
  const slide = usePaneSlide();
  const { pane } = slide;
  const [openKey, setOpenKey] = useState<string | null>(null);
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  useAskPillCollapse(useScrollOffset(scrollRef));
  const popDelays = useNewSincePreviousVisit(collected, collectedAtStart);
  const choose = (next: CollectionsPane) => {
    if (next === pane) return;
    slide.choose(next);
    setOpenKey(null);
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  };
  return (
    <ThemeScope scheme="light">
      <TabScreen
        title="Collections"
        trailing={<SettingsButton />}
        backdrop={<HeaderBlur />}
        contentTop={CONTENT_TOP}
        scrollRef={scrollRef}
        segments={
          <SegmentedControl
            appearance="plain"
            options={paneOptions}
            value={pane}
            onChange={choose}
            accessibilityLabel="Collections"
          />
        }
      >
        <Animated.View
          style={[
            { paddingTop: 6, paddingHorizontal: 16, paddingBottom: 24, gap: 16 },
            slide.style,
          ]}
        >
          {pane === 'foods' ? (
            <FoodsHero
              collected={collected}
              openKey={openKey}
              onOpen={setOpenKey}
              popDelays={popDelays}
            />
          ) : (
            <SetsPane
              collected={collected}
              openKey={openKey}
              onOpen={setOpenKey}
              popDelays={popDelays}
            />
          )}
        </Animated.View>
      </TabScreen>
    </ThemeScope>
  );
}
