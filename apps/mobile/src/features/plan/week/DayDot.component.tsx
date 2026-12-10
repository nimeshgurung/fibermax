import { Pressable, Text, keyframeValue, radius, useKeyframes } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { dayPop, dayUntick } from '../plan.motion';
import type { DayLook } from '../plan.utils';
import { dayLook, dayState } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import type { PlanInk } from '../usePlanInk.hook';
import { TickBurst } from './TickBurst.component';

const DISC = 34;
const COLUMN = 36;
const LABEL_HEIGHT = 10;
const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const LETTERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

type DayDotProps = {
  index: number;
  todayIndex: number;
  done: boolean;
  locked: boolean;
  chip: string;
  grams: number;
  title: string;
  onToggle?: () => void;
};

type DiscLook = { face: ViewStyle; letter: string; dim: number };

function ring(spread: number, colour: string, inset = false) {
  return { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: spread, color: colour, inset };
}

function discLooks(ink: PlanInk, chip: string): Record<DayLook, DiscLook> {
  const white = ink.card;
  const outer = [ring(2.5, white), ring(5, ink.ink)];
  return {
    'locked-done': { face: { backgroundColor: white }, letter: chip, dim: 1 },
    locked: { face: { backgroundColor: ink.fade(white, 0.22) }, letter: white, dim: 1 },
    'today-done': { face: { backgroundColor: chip, boxShadow: outer }, letter: white, dim: 1 },
    today: {
      face: { backgroundColor: white, boxShadow: [ring(2, ink.fade(chip, 0.45), true), ...outer] },
      letter: ink.ink,
      dim: 1,
    },
    done: { face: { backgroundColor: chip }, letter: white, dim: 1 },
    later: { face: { boxShadow: [ring(1.5, ink.soft, true)] }, letter: ink.mute, dim: 0.6 },
    past: { face: { backgroundColor: ink.tint }, letter: ink.mute, dim: 1 },
  };
}

function useTickMotion(done: boolean) {
  const pop = useKeyframes();
  const untick = useKeyframes();
  const [burst, setBurst] = useState(0);
  const [was, setWas] = useState(done);
  if (was !== done) {
    setWas(done);
    setBurst((count) => count + Number(done));
  }
  const { play: playPop } = pop;
  const { play: playUntick } = untick;
  const firstRef = useRef(true);
  useEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    if (done) playPop(dayPop.play);
    else playUntick(dayUntick.play);
  }, [done, playPop, playUntick]);
  const style = useAnimatedStyle(() => {
    const scale = done
      ? keyframeValue(pop.progress.get(), dayPop.scale.offsets, dayPop.scale.values)
      : keyframeValue(untick.progress.get(), dayUntick.scale.offsets, dayUntick.scale.values);
    return { transform: [{ scale }] };
  });
  return { style, burst };
}

function DayColumn(props: Omit<DayDotProps, 'title' | 'onToggle'>) {
  const ink = usePlanInk();
  const { index, todayIndex, done, chip, grams, locked } = props;
  const look = discLooks(ink, chip)[dayLook(index, todayIndex, done, locked)];
  const motion = useTickMotion(done);
  const labelInk = [ink.ink, ink.card][Number(locked)];
  return (
    <View style={{ width: COLUMN, alignItems: 'center', gap: 5 }}>
      <Animated.View
        style={[
          {
            width: DISC,
            height: DISC,
            borderRadius: radius.full,
            alignItems: 'center',
            justifyContent: 'center',
            opacity: look.dim,
          },
          look.face,
          motion.style,
        ]}
      >
        <Text variant="caption1" emphasized ink={look.letter} size={12.5} leading={12.5}>
          {LETTERS[index]}
        </Text>
      </Animated.View>
      <View style={{ height: LABEL_HEIGHT, justifyContent: 'center' }}>
        <Text variant="caption2" emphasized ink={labelInk} size={10.5} leading={10.5}>
          {index === todayIndex ? 'Today' : ''}
        </Text>
      </View>
      {motion.burst > 0 ? (
        <TickBurst key={motion.burst} chip={chip} deep={ink.deep} label={`+${grams} g`} />
      ) : null}
    </View>
  );
}

function ToggleDay({ props, children }: { props: DayDotProps; children: ReactNode }) {
  return (
    <Pressable
      feedback="icon"
      haptic="selection"
      accessibilityRole="checkbox"
      accessibilityLabel={`${props.title}: done today`}
      accessibilityState={{ checked: props.done }}
      onPress={props.onToggle}
    >
      {children}
    </Pressable>
  );
}

export function DayDot(props: DayDotProps) {
  const column = <DayColumn {...props} />;
  if (props.onToggle) return <ToggleDay props={props}>{column}</ToggleDay>;
  return (
    <View
      accessible
      accessibilityLabel={`${DAY_NAMES[props.index]}: ${dayState(props.index, props.todayIndex, props.done)}`}
    >
      {column}
    </View>
  );
}
