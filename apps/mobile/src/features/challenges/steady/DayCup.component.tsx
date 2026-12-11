import {
  Pressable,
  Text,
  TickMark,
  radius,
  timingConfig,
  usePrefersReducedMotion,
} from '@fibermax/design-system';
import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import type { DayMark, WeekDay } from '../challenges.types';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { usePop } from '../kit/usePop.hook';
import type { PopStyle } from '../kit/usePop.hook';
import { CupSpill } from './CupSpill.component';
import { cupView } from './steady.utils';
import { cupMotion, cupSize } from './steady.motion';

type DayCupProps = {
  day: WeekDay;
  mark: DayMark;
  today: boolean;
  target: number;
  hitBeat: number;
  onPress: () => void;
};

function useFillHeight(share: number) {
  const reduceMotion = usePrefersReducedMotion();
  const fill = useSharedValue(share);
  useEffect(() => {
    fill.set(
      reduceMotion
        ? share
        : withTiming(share, timingConfig(cupMotion.fill.length, { easing: cupMotion.fill.easing })),
    );
  }, [fill, reduceMotion, share]);
  return useAnimatedStyle(() => ({ height: `${Math.min(1, Math.max(0, fill.get())) * 100}%` }));
}

type CupGlassProps = {
  later: boolean;
  hit: boolean;
  thin: boolean;
  fillStyle: ReturnType<typeof useFillHeight>;
  children: ReactNode;
};

function CupFill({ hit, thin, fillStyle }: Omit<CupGlassProps, 'later' | 'children'>) {
  const ink = useChallengeInk();
  const top = hit ? 9 : 6;
  const look = thin
    ? { from: ink.brandWash, to: ink.brand, opacity: 0.7 }
    : { from: ink.brand, to: ink.deep, opacity: 1 };
  return (
    <Animated.View
      style={[
        {
          borderTopLeftRadius: top,
          borderTopRightRadius: top,
          borderBottomLeftRadius: 13,
          borderBottomRightRadius: 13,
          backgroundImage: `linear-gradient(180deg, ${look.from}, ${look.to})`,
          opacity: look.opacity,
        },
        fillStyle,
      ]}
    />
  );
}

function CupGlass({ later, hit, thin, fillStyle, children }: CupGlassProps) {
  const ink = useChallengeInk();
  const look = later ? { fill: 'transparent', opacity: 0.6 } : { fill: ink.tint, opacity: 1 };
  return (
    <View
      style={{
        width: cupSize.width,
        height: cupSize.height,
        borderTopLeftRadius: 9,
        borderTopRightRadius: 9,
        borderBottomLeftRadius: 14,
        borderBottomRightRadius: 14,
        backgroundColor: look.fill,
        borderWidth: 1.5,
        borderColor: ink.soft,
        opacity: look.opacity,
        justifyContent: 'flex-end',
      }}
    >
      <View
        style={{
          position: 'absolute',
          zIndex: 2,
          left: -6,
          right: -6,
          top: -2,
          height: 3,
          borderRadius: 2,
          backgroundColor: ink.shadow(0.22),
        }}
      />
      <CupFill hit={hit} thin={thin} fillStyle={fillStyle} />
      {children}
    </View>
  );
}

type CupFootProps = { today: boolean; letter: string; hit: boolean; markPop: PopStyle };

function CupFoot({ today, letter, hit, markPop }: CupFootProps) {
  const ink = useChallengeInk();
  const label = today
    ? {
        box: {
          paddingVertical: 3,
          paddingHorizontal: 6,
          borderRadius: radius.full,
          backgroundColor: ink.ink,
        },
        ink: ink.white,
        text: 'Today',
      }
    : { box: undefined, ink: ink.ink, text: letter };
  return (
    <>
      <View style={{ width: cupSize.label, alignItems: 'center' }}>
        <View style={label.box}>
          <Text variant="caption1" ink={label.ink} emphasized size={11.5} leading={12}>
            {label.text}
          </Text>
        </View>
      </View>
      <Animated.View
        style={[
          {
            width: 22,
            height: 22,
            borderRadius: 11,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: hit ? ink.deep : 'transparent',
          },
          markPop,
        ]}
      >
        {hit ? <TickMark size={13} colour={ink.white} /> : null}
      </Animated.View>
    </>
  );
}

export function DayCup({ day, mark, today, target, hitBeat, onPress }: DayCupProps) {
  const view = cupView({ day, mark, today, target, hitBeat });
  const fillStyle = useFillHeight(view.fill);
  const markPop = usePop(view.markBeat, 700);
  const spillPop = usePop(view.spillBeat, 500);
  return (
    <Pressable
      feedback="tile"
      accessibilityLabel={view.label}
      onPress={onPress}
      style={{ width: cupSize.day, alignItems: 'center', gap: 7 }}
    >
      <CupGlass later={view.later} hit={view.hit} thin={view.thin} fillStyle={fillStyle}>
        {view.extra > 0 ? <CupSpill extra={view.extra} pop={spillPop} /> : null}
      </CupGlass>
      <CupFoot today={today} letter={day.letter} hit={view.hit} markPop={markPop} />
    </Pressable>
  );
}
