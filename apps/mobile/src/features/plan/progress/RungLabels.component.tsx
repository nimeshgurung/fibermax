import { ChevronMark, Pressable, Text, radius } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';
import type { Rung } from '../plan.types';
import { tweakRungWords } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import { YayPill } from './YayPill.component';

const LABEL_LEFT = 146;
const LABEL_BAND = 160;

type LabelBoxProps = {
  y: number;
  children: ReactNode;
  style?: AnimatedStyle<ViewStyle>;
};

export function LabelBox({ y, children, style }: LabelBoxProps) {
  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        {
          position: 'absolute',
          left: LABEL_LEFT,
          right: 0,
          top: y - LABEL_BAND / 2,
          height: LABEL_BAND,
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
}

function Detail({ strong, rest }: { strong?: string; rest?: string }) {
  const ink = usePlanInk();
  return (
    <View style={{ marginTop: 3 }}>
      <Text variant="footnote" color="mute" size={13} leading={16.9}>
        {strong ? (
          <Text variant="footnote" emphasized ink={ink.number} size={13} leading={16.9}>
            {strong}
          </Text>
        ) : null}
        {rest}
      </Text>
    </View>
  );
}

export function StartLabel({ rung }: { rung: Rung }) {
  return (
    <>
      <Text variant="subheadline" emphasized numberOfLines={2} size={15} leading={18}>
        Where you started
      </Text>
      <Detail rest={`${rung.grams} g on a usual day`} />
    </>
  );
}

export function TweakLabel({ rung, goal, week }: { rung: Rung; goal: number; week: number }) {
  const ink = usePlanInk();
  const words = tweakRungWords(rung, goal, week);
  const titleInk = [undefined, ink.fade(ink.ink, 0.55)][Number(words.ghost)];
  return (
    <>
      <Text
        variant="subheadline"
        emphasized
        numberOfLines={2}
        ink={titleInk}
        size={15}
        leading={18}
      >
        {words.title}
      </Text>
      <Detail strong={words.strong} rest={words.rest} />
      {words.yay ? <YayPill label={words.yay} /> : null}
    </>
  );
}

function NextButton({ onPress, plantGoal }: { onPress?: () => void; plantGoal: number }) {
  const ink = usePlanInk();
  if (!onPress) return null;
  return (
    <Pressable
      feedback="button"
      onPress={onPress}
      accessibilityLabel={`Next: ${plantGoal} plants`}
      style={{
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 9,
        paddingTop: 8,
        paddingBottom: 8,
        paddingLeft: 14,
        paddingRight: 12,
        borderRadius: radius.full,
        backgroundColor: ink.deep,
        boxShadow: [{ offsetX: 0, offsetY: 4, blurRadius: 12, color: ink.fade(ink.deep, 0.3) }],
      }}
    >
      <Text variant="footnote" emphasized ink={ink.card} size={13} leading={13}>
        {`Next: ${plantGoal} plants`}
      </Text>
      <ChevronMark size={13} colour={ink.card} />
    </Pressable>
  );
}

type GoalLabelProps = {
  rung: Rung;
  usual: number;
  plantGoal: number;
  onNext?: () => void;
};

export function GoalLabel({ rung, usual, plantGoal, onNext }: GoalLabelProps) {
  const there = usual >= rung.grams;
  return (
    <>
      <Text variant="title3" size={19} leading={20.9}>{`${rung.grams} g a day`}</Text>
      {there ? (
        <>
          <Detail rest="You’re there." />
          <NextButton onPress={onNext} plantGoal={plantGoal} />
        </>
      ) : (
        <Detail
          strong={`${Number((rung.grams - usual).toFixed(1))} g to go.`}
          rest={
            (rung.reach ?? 0) >= rung.grams
              ? ' This week’s tweaks get you there.'
              : ' One rung at a time.'
          }
        />
      )}
    </>
  );
}

export function YouLabel({
  shown,
  base,
  grams,
  numberStyle,
}: {
  shown: number;
  base: number;
  grams: number;
  numberStyle?: AnimatedStyle<ViewStyle>;
}) {
  const ink = usePlanInk();
  return (
    <View>
      <Animated.View
        style={[
          {
            flexDirection: 'row',
            alignItems: 'baseline',
            gap: 3,
            alignSelf: 'flex-start',
            transformOrigin: 'left center',
          },
          numberStyle,
        ]}
      >
        <Text variant="jumbo" ink={ink.number} tabularNumbers>
          {String(shown)}
        </Text>
        <Text variant="title2" emphasized ink={ink.number} size={24} leading={24}>
          g
        </Text>
      </Animated.View>
      <View style={{ marginTop: 8 }}>
        <Text variant="subheadline" emphasized size={15} leading={18}>
          Your usual day
        </Text>
      </View>
      <View style={{ marginTop: 3 }}>
        <Text variant="footnote" color="mute" size={13} leading={16.9}>
          {grams > base ? `Up from ${base} g when you started` : 'Your first tweak adds a rung'}
        </Text>
      </View>
    </View>
  );
}
