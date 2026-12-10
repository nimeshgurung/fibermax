import { GutColony, Screen, useThemeControls, withSheetSpring } from '@fibermax/design-system';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { setTabChromeHidden } from '@/shared/navigation';
import { PlateLens } from './PlateLens.component';
import { SpokenWords } from './SpokenWords.component';
import { TodayActors } from './TodayActors.component';
import { TodayFlyLayer } from './TodayFlyLayer.component';
import { TodayGear } from './TodayGear.component';
import { TodaySheet } from './TodaySheet.component';
import { sceneButtons } from './today-buttons.utils';
import { sceneMeasure, sceneStops } from './today-scene.constants';
import { sceneLayout } from './today-scene.utils';
import { sceneLook } from './today.utils';
import { usePhoto } from './usePhoto.hook';
import { useSelectedDay } from './useSelectedDay.hook';
import { useTodayScene } from './useTodayScene.hook';
import { useSpeak } from './useSpeak.hook';
import { useTodayRun } from './useTodayRun.hook';
import { useVoiceAmp } from './useVoiceAmp.hook';

const HOME_STOPS = [sceneStops.full, sceneStops.peek] as const;
const HOME_ZONE_BOTTOM = sceneStops.peek - sceneMeasure.zoneBottomGap;
const BUSY_ZONE_BOTTOM = sceneMeasure.zoneBusyBottom;

function GutLayer({ sheetTop, children }: { sheetTop: SharedValue<number>; children: ReactNode }) {
  const { width } = useWindowDimensions();
  const style = useAnimatedStyle(() => {
    const { eased } = sceneLayout(sheetTop.get(), width);
    return {
      opacity: 1 - sceneMeasure.gutFade * eased,
      transform: [{ scale: 1 - sceneMeasure.gutShrink * eased }],
    };
  });
  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.gut, style]}>
      {children}
    </Animated.View>
  );
}

function useChromeShownOnLeave() {
  useEffect(
    () => () => {
      setTabChromeHidden(false);
    },
    [],
  );
}

function useDayMood(grams: number, goal: number) {
  const { setProgress } = useThemeControls();
  useEffect(() => {
    setProgress(Math.min(1, grams / Math.max(1, goal)));
  }, [goal, grams, setProgress]);
}

export function TodayScreen() {
  const run = useTodayRun();
  const { meals, sheetTop, maxRef, counterRef, phase, override, feeding, speech } = run;
  const day = useSelectedDay(meals);
  const speak = useSpeak(run);
  const voice = useVoiceAmp(speak.listening);
  const photo = usePhoto(run);
  const look = sceneLook(phase, override, speech.held !== null);
  useChromeShownOnLeave();
  const { grams, kinds, line, pose } = useTodayScene(run, day);
  useDayMood(grams, meals.goal);
  const onPoke = () => {
    if (run.expanded) sheetTop.set(withSheetSpring(sceneStops.peek));
    run.poke();
  };
  const buttons = sceneButtons(phase, !day.isToday, {
    speak: () => void speak.start(),
    photo: () => void photo.start(),
    snap: photo.snap,
    cancelSpeak: speak.cancel,
    cancelPhoto: photo.cancel,
  });

  return (
    <Screen gutter={false} gap="none">
      <GutLayer sheetTop={sheetTop}>
        <GutColony
          kinds={kinds}
          progress={grams / Math.max(1, meals.goal)}
          dimmed={look.dimmed}
          zoneTop={sceneMeasure.zoneTop}
          zoneBottom={look.busy ? BUSY_ZONE_BOTTOM : HOME_ZONE_BOTTOM}
          burstFrom={feeding.burstFrom}
        />
      </GutLayer>
      <PlateLens
        stage={photo.stage}
        hint={photo.hint}
        source={photo.plate.source}
        circle={photo.plate.circle}
        flashes={photo.flashes}
        sheetTop={sheetTop}
        onSnap={photo.snap}
      />
      <TodaySheet
        meals={meals}
        day={day}
        grams={grams}
        snapPoints={HOME_STOPS}
        sheetTop={sheetTop}
        monthOpening={run.monthOpening}
        locked={look.busy}
        counterRef={counterRef}
        stickerRef={photo.sticker.slotRef}
        landing={photo.sticker.landing}
        bumps={feeding.bumps}
        onSnap={(index) => {
          run.setExpanded(index === 0);
        }}
      />
      <SpokenWords words={speak.words} picked={speak.picked} onWordRef={speak.onWordRef} />
      <TodayActors
        sheetTop={sheetTop}
        month={run.monthOpening}
        maxRef={maxRef}
        pose={pose}
        blinking={pose === 'idle' && !look.chewing}
        tilt={look.tilt}
        line={line}
        lineVisible={look.lineVisible}
        joyLift={look.joyLift}
        onPoke={onPoke}
        left={buttons.left}
        right={buttons.right}
        voice={voice}
      />
      <TodayGear sheetTop={sheetTop} busy={run.busy} />
      <TodayFlyLayer run={run} photo={photo} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  gut: { transformOrigin: '50% 30%' },
});
