import {
  GlyphTile,
  Text,
  TickMark,
  VerticalGradient,
  foodColours,
  fixedColors,
  foodSwatch,
  mix,
  radius,
} from '@fibermax/design-system';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import type { PlanTweak } from '../plan.types';
import { habitLine } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import type { PlanInk } from '../usePlanInk.hook';
import { DayDot } from './DayDot.component';

const CARD_RADIUS = 32;
const WEEK_DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
const LOCKED_DEPTH = 0.28;

type TweakCardProps = {
  tweak: PlanTweak;
  todayIndex: number;
  onToggleToday: () => void;
  motionStyle?: AnimatedStyle<ViewStyle>;
};

function HabitBadge() {
  const ink = usePlanInk();
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 6,
        paddingVertical: 5,
        paddingLeft: 7,
        paddingRight: 9,
        borderRadius: radius.full,
        backgroundColor: ink.fade(ink.card, 0.22),
      }}
    >
      <TickMark size={12} colour={ink.card} />
      <Text variant="caption2" emphasized ink={ink.card} size={11.5} leading={11.5} tracking={0.01}>
        Now a habit
      </Text>
    </View>
  );
}

function headLooks(ink: PlanInk, chip: string) {
  return {
    locked: { tile: ink.fade(ink.card, 0.92), title: ink.card, pill: ink.card, pillText: chip },
    active: { tile: ink.tinted(chip, 0.18), title: ink.ink, pill: chip, pillText: ink.card },
  };
}

function Head({ tweak, chip, locked }: { tweak: PlanTweak; chip: string; locked: boolean }) {
  const ink = usePlanInk();
  const look = headLooks(ink, chip)[locked ? 'locked' : 'active'];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
      <GlyphTile
        kind={tweak.kind}
        size={52}
        glyphSize={38}
        background={look.tile}
        foodColour={tweak.colour ? foodColours[tweak.colour] : null}
      />
      <View style={{ flex: 1, minWidth: 0 }}>
        {locked ? <HabitBadge /> : null}
        <Text variant="title3" ink={look.title} size={19} leading={21.85} tracking={-0.01}>
          {tweak.title}
        </Text>
      </View>
      <View
        style={{
          alignSelf: 'flex-start',
          marginTop: 3,
          paddingVertical: 7,
          paddingHorizontal: 11,
          borderRadius: radius.full,
          backgroundColor: look.pill,
        }}
      >
        <Text variant="subheadline" emphasized ink={look.pillText} size={15} leading={15}>
          {`+${tweak.grams} g`}
        </Text>
      </View>
    </View>
  );
}

function HabitLine({ tweak, todayIndex }: { tweak: PlanTweak; todayIndex: number }) {
  const ink = usePlanInk();
  const line = habitLine(tweak, todayIndex);
  return (
    <View style={{ marginTop: 16 }}>
      <Text variant="headline" ink={ink.ink} size={14} leading={18.2}>
        {line.lead}
        {line.strong ? (
          <Text variant="headline" emphasized ink={ink.number} size={14} leading={18.2}>
            {line.strong}
          </Text>
        ) : null}
        {line.tail}
      </Text>
    </View>
  );
}

function CardFace({ chip, locked }: { chip: string; locked: boolean }) {
  const ink = usePlanInk();
  if (locked) {
    return (
      <View
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          borderRadius: CARD_RADIUS,
        }}
      >
        <VerticalGradient
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            transform: [{ rotate: '-30deg' }, { scale: 1.6 }],
          }}
          stops={[
            { offset: 0, colour: chip },
            { offset: 1, colour: mix(chip, fixedColors.black, LOCKED_DEPTH) },
          ]}
        />
      </View>
    );
  }
  return (
    <VerticalGradient
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        borderRadius: CARD_RADIUS,
      }}
      stops={[
        { offset: 0, colour: ink.tinted(chip, 0.1) },
        { offset: 0.62, colour: ink.card },
        { offset: 1, colour: ink.card },
      ]}
    />
  );
}

export function TweakCard({ tweak, todayIndex, onToggleToday, motionStyle }: TweakCardProps) {
  const ink = usePlanInk();
  const chip = foodSwatch(ink.theme.family, tweak.kind).chip;
  const locked = tweak.state === 'habit';
  return (
    <Animated.View
      style={[
        {
          padding: 18,
          borderRadius: CARD_RADIUS,
          backgroundColor: ink.card,
          boxShadow: [
            { offsetX: 0, offsetY: 1, blurRadius: 2, color: ink.fade(ink.ink, 0.05) },
            { offsetX: 0, offsetY: 16, blurRadius: 36, color: ink.fade(ink.deep, 0.11) },
          ],
        },
        motionStyle,
      ]}
    >
      <CardFace chip={chip} locked={locked} />
      <Head tweak={tweak} chip={chip} locked={locked} />
      <View style={{ marginTop: 12 }}>
        <Text
          variant="subheadline"
          ink={locked ? ink.fade(ink.card, 0.88) : ink.mute}
          size={14}
          leading={19.6}
        >
          {locked ? `+${tweak.grams} g on every usual day from now on. Nice work.` : tweak.why}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 18,
          paddingHorizontal: 2,
        }}
      >
        {WEEK_DAYS.map((day, index) => (
          <DayDot
            key={day}
            index={index}
            todayIndex={todayIndex}
            done={tweak.days[index] ?? false}
            locked={locked}
            chip={chip}
            grams={tweak.grams}
            title={tweak.title}
            onToggle={index === todayIndex && !locked ? onToggleToday : undefined}
          />
        ))}
      </View>
      {locked ? null : <HabitLine tweak={tweak} todayIndex={todayIndex} />}
    </Animated.View>
  );
}
