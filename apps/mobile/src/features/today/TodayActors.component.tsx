import { Mascot, Pressable, mascotSize } from '@fibermax/design-system';
import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import { useState } from 'react';
import type { RefObject } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import type { SharedValue } from 'react-native-reanimated';
import { SceneButton } from './SceneButton.component';
import { monthGrid } from './today-calendar.utils';
import { TodayBubble } from './TodayBubble.component';
import { useCssTransition } from './useCssTransition.hook';
import type { SceneButtonMode, Voice } from './SceneButton.component';
import { sceneMeasure } from './today-scene.constants';
import { sceneLayout } from './today-scene.utils';

export type ActorButton = {
  icon: 'mic' | 'camera' | 'close' | 'shutter' | 'plus';
  label: string;
  mode: SceneButtonMode;
  onPress: () => void;
  hidden?: boolean;
  dimmed?: boolean;
};

type TodayActorsProps = {
  sheetTop: SharedValue<number>;
  month: SharedValue<number>;
  maxRef: RefObject<MascotHandle | null>;
  pose: MascotPose;
  blinking: boolean;
  tilt: number;
  line: string;
  lineVisible: boolean;
  joyLift: boolean;
  onPoke: () => void;
  left: ActorButton;
  right: ActorButton;
  voice: Voice;
};

const BUBBLE_FADE = 4;
const BUBBLE_FADE_MS = 250;
const fadeCurve = Easing.bezier(0.25, 0.1, 0.25, 1).factory();
const LABEL_FADE = 3;

type SceneMotion = {
  sheetTop: SharedValue<number>;
  month: SharedValue<number>;
  monthRows: number;
  width: number;
};

function useButtonStyles({ sheetTop, month, monthRows, width }: SceneMotion) {
  const leftStyle = useAnimatedStyle(() => {
    const { buttons } = sceneLayout(sheetTop.get(), width, month.get(), monthRows);
    return {
      transform: [
        { translateX: buttons.speakX },
        { translateY: buttons.y },
        { scale: buttons.scale },
      ],
    };
  });
  const rightStyle = useAnimatedStyle(() => {
    const { buttons } = sceneLayout(sheetTop.get(), width, month.get(), monthRows);
    return {
      transform: [
        { translateX: buttons.photoX },
        { translateY: buttons.y },
        { scale: buttons.scale },
      ],
    };
  });
  const labelStyle = useAnimatedStyle(() => ({
    opacity:
      1 -
      Math.min(1, sceneLayout(sheetTop.get(), width, month.get(), monthRows).eased * LABEL_FADE),
  }));
  return { leftStyle, rightStyle, labelStyle };
}

export function TodayActors(props: TodayActorsProps) {
  const {
    sheetTop,
    month,
    maxRef,
    pose,
    blinking,
    tilt,
    line,
    lineVisible,
    joyLift,
    onPoke,
    left,
    right,
    voice,
  } = props;
  const { width } = useWindowDimensions();
  const [monthRows] = useState(() => monthGrid(new Date()).rows.length);
  const maxStyle = useAnimatedStyle(() => {
    const { mascot } = sceneLayout(sheetTop.get(), width, month.get(), monthRows);
    return {
      transform: [
        { translateX: mascot.x },
        { translateY: mascot.y },
        { scale: mascot.size / sceneMeasure.mascot },
      ],
    };
  });
  const bubbleOpacity = useCssTransition(
    () => {
      'worklet';
      const { linear } = sceneLayout(sheetTop.get(), width, month.get(), monthRows);
      return lineVisible && line ? 1 - Math.min(1, linear * BUBBLE_FADE) : 0;
    },
    { initial: 1, duration: BUBBLE_FADE_MS, easing: fadeCurve },
  );
  const bubbleStyle = useAnimatedStyle(() => {
    const { mascot } = sceneLayout(sheetTop.get(), width, month.get(), monthRows);
    const lift = joyLift ? sceneMeasure.bubbleJoyLift : 0;
    return {
      opacity: bubbleOpacity.get(),
      transform: [{ translateY: mascot.y + mascot.size * sceneMeasure.bubbleHeadShare - lift }],
    };
  });
  const { leftStyle, rightStyle, labelStyle } = useButtonStyles({
    sheetTop,
    month,
    monthRows,
    width,
  });

  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <Animated.View pointerEvents="none" style={[styles.bubble, { width }, bubbleStyle]}>
        <View style={styles.bubbleFoot}>
          <TodayBubble text={line} />
        </View>
      </Animated.View>
      <Animated.View pointerEvents="box-none" style={[styles.max, maxStyle]}>
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          <Mascot ref={maxRef} pose={pose} blinking={blinking} tilt={tilt} loudness={voice.amp} />
        </View>
        <Pressable
          feedback="none"
          haptic="impactLight"
          accessibilityLabel="Max"
          accessibilityHint="Pokes Max"
          onPress={onPoke}
          style={styles.hit}
        />
      </Animated.View>
      <SceneButton {...left} voice={voice} style={leftStyle} labelStyle={labelStyle} />
      <SceneButton {...right} style={rightStyle} labelStyle={labelStyle} />
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { position: 'absolute', left: 0, top: 0, height: 0 },
  bubbleFoot: { position: 'absolute', left: 0, right: 0, bottom: 0, alignItems: 'center' },
  max: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: mascotSize.regular,
    height: mascotSize.regular,
    transformOrigin: 'left top',
  },
  hit: { position: 'absolute', left: '27%', right: '27%', top: '26%', bottom: '13%' },
});
