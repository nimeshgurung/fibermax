import { Text, TickMark, foodColours, radius, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { rainbow } from '../challenges.data';
import type { ChallengesState } from '../challenges.types';
import { KindTile } from '../kit/KindTile.component';
import { Sparks } from '../kit/Sparks.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { usePop } from '../kit/usePop.hook';
import type { ChallengeWeek } from '../week.utils';
import { beanDays, beanKey, beanToday, bifidoSlots } from './creator.utils';

type ProgressProps = {
  week: ChallengeWeek;
  state: ChallengesState;
  colour: string;
  fresh: { index: number; beat: number } | null;
};

function Burst({ beat, colour, y }: { beat: number | null; colour: string; y: number }) {
  return beat === null ? null : <Sparks burst={{ id: beat, x: '50%', y, colour }} />;
}

type BeanState = { done: boolean; today: boolean; later: boolean; colour: string };

type Ink = ReturnType<typeof useChallengeInk>;

function beanLook(bean: BeanState, ink: Ink) {
  const edge = withAlpha(bean.colour, 0.45);
  const looks = {
    done: {
      backgroundColor: bean.colour,
      borderWidth: 0,
      borderColor: edge,
      opacity: 1,
      ink: ink.white,
    },
    later: {
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      borderColor: ink.soft,
      opacity: 0.6,
      ink: ink.mute,
    },
    today: {
      backgroundColor: ink.white,
      borderWidth: 1.5,
      borderColor: edge,
      opacity: 1,
      ink: ink.ink,
    },
    open: {
      backgroundColor: ink.tint,
      borderWidth: 0,
      borderColor: edge,
      opacity: 1,
      ink: ink.mute,
    },
  };
  const { ink: text, ...box } = looks[beanKey(bean)];
  const ring: ViewStyle['boxShadow'] = [
    { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 2.5, color: ink.white },
    { offsetX: 0, offsetY: 0, blurRadius: 0, spreadDistance: 5, color: ink.ink },
  ];
  return { text, box: { ...box, boxShadow: bean.today ? ring : undefined } };
}

function BeanDay({
  label,
  done,
  today,
  later,
  colour,
  popBeat,
}: {
  label: string;
  done: boolean;
  today: boolean;
  later: boolean;
  colour: string;
  popBeat: number | null;
}) {
  const ink = useChallengeInk();
  const pop = usePop(popBeat);
  const look = beanLook({ done, today, later, colour }, ink);
  return (
    <View style={{ width: 36, alignItems: 'center', gap: 5 }}>
      <Animated.View
        style={[
          {
            width: 34,
            height: 34,
            borderRadius: radius.full,
            alignItems: 'center',
            justifyContent: 'center',
            ...look.box,
          },
          pop,
        ]}
      >
        <Text variant="caption1" ink={look.text} emphasized size={12.5} leading={14}>
          {label}
        </Text>
      </Animated.View>
      <View style={{ height: 11 }}>
        <Text variant="caption2" emphasized size={10.5} leading={11}>
          {today ? 'Today' : ''}
        </Text>
      </View>
      <Burst beat={popBeat} colour={colour} y={17} />
    </View>
  );
}

export function BeanDays({ week, state, colour, fresh }: ProgressProps) {
  const days = beanDays(week, state);
  const today = beanToday(week, state);
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 2 }}>
      {week.days.map((day) => (
        <BeanDay
          key={day.key}
          label={day.letter}
          done={Boolean(days[day.index])}
          today={day.index === today}
          later={day.index > today}
          colour={colour}
          popBeat={fresh?.index === day.index ? fresh.beat : null}
        />
      ))}
    </View>
  );
}

function ColourDot({
  hex,
  label,
  on,
  popBeat,
}: {
  hex: string;
  label: string;
  on: boolean;
  popBeat: number | null;
}) {
  const ink = useChallengeInk();
  const pop = usePop(popBeat);
  const look = on
    ? {
        backgroundColor: hex,
        borderWidth: 0,
        boxShadow: [{ offsetX: 0, offsetY: 5, blurRadius: 12, color: withAlpha(hex, 0.35) }],
        text: ink.ink,
        tick: <TickMark size={18} colour={ink.white} />,
      }
    : {
        backgroundColor: 'transparent',
        borderWidth: 2,
        boxShadow: undefined,
        text: ink.mute,
        tick: null,
      };
  const { text, tick, ...box } = look;
  return (
    <View style={{ width: 46, alignItems: 'center', gap: 7 }}>
      <Animated.View
        style={[
          {
            width: 38,
            height: 38,
            borderRadius: radius.full,
            alignItems: 'center',
            justifyContent: 'center',
            borderStyle: 'dashed',
            borderColor: withAlpha(hex, 0.6),
            ...box,
          },
          pop,
        ]}
      >
        {tick}
      </Animated.View>
      <Text variant="caption2" ink={text} emphasized size={11} leading={12}>
        {label}
      </Text>
      <Burst beat={popBeat} colour={hex} y={19} />
    </View>
  );
}

export function RainbowRow({ week, fresh }: ProgressProps) {
  const have = rainbow.filter((colour) => week.colours.has(colour.id)).length;
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {rainbow.map((colour, index) => (
        <ColourDot
          key={colour.id}
          hex={foodColours[colour.id]}
          label={colour.label}
          on={week.colours.has(colour.id)}
          popBeat={fresh && have - 1 === index ? fresh.beat : null}
        />
      ))}
    </View>
  );
}

function SlotTile({
  kind,
  label,
  empty,
  popBeat,
  colour,
}: {
  kind: number;
  label: string;
  empty: boolean;
  popBeat: number | null;
  colour: string;
}) {
  const pop = usePop(popBeat);
  return (
    <View style={{ flex: 1, minWidth: 0, alignItems: 'center', gap: 6 }}>
      <Animated.View style={pop}>
        <KindTile kind={kind} size={52} empty={empty} />
      </Animated.View>
      <Text
        variant="caption2"
        color={empty ? 'textMuted' : 'text'}
        emphasized
        size={11}
        leading={12.6}
        align="center"
        numberOfLines={1}
      >
        {label}
      </Text>
      <Burst beat={popBeat} colour={colour} y={26} />
    </View>
  );
}

export function BifidoSlots({ week, colour, fresh }: ProgressProps) {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {bifidoSlots(week, fresh).map(({ key, ...slot }) => (
        <SlotTile key={key} {...slot} colour={colour} />
      ))}
    </View>
  );
}
