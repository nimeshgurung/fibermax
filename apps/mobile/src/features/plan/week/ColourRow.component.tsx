import { Text, TickMark, foodColours, radius, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { weekColours } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import { useFreshPop } from '../useFreshPop.hook';

const COLOUR_DELAY = 200;
const COLOUR_STEP = 90;

type ColourCellProps = {
  id: (typeof weekColours)[number]['id'];
  short: string;
  label: string;
  on: boolean;
  freshIndex: number;
};

function cellLooks(hex: string) {
  return {
    eaten: {
      word: 'eaten',
      tone: 'text',
      face: {
        backgroundColor: hex,
        boxShadow: [{ offsetX: 0, offsetY: 5, blurRadius: 12, color: withAlpha(hex, 0.35) }],
      },
    },
    waiting: {
      word: 'not yet',
      tone: 'mute',
      face: { borderWidth: 2, borderStyle: 'dashed', borderColor: withAlpha(hex, 0.6) },
    },
  } satisfies Record<string, { word: string; tone: 'text' | 'mute'; face: ViewStyle }>;
}

function ColourCell({ id, short, label, on, freshIndex }: ColourCellProps) {
  const ink = usePlanInk();
  const look = cellLooks(foodColours[id])[on ? 'eaten' : 'waiting'];
  const popStyle = useFreshPop(freshIndex >= 0, COLOUR_DELAY + freshIndex * COLOUR_STEP);
  return (
    <View
      accessibilityRole="text"
      accessibilityLabel={`${label}: ${look.word}`}
      style={{ width: 46, alignItems: 'center', gap: 7 }}
    >
      <Animated.View
        style={[
          {
            width: 38,
            height: 38,
            borderRadius: radius.full,
            alignItems: 'center',
            justifyContent: 'center',
          },
          look.face,
          popStyle,
        ]}
      >
        {on ? <TickMark size={18} colour={ink.card} /> : null}
      </Animated.View>
      <Text variant="caption2" color={look.tone} size={11} leading={11}>
        {short}
      </Text>
    </View>
  );
}

type ColourRowProps = { eaten: ReadonlySet<string>; fresh: ReadonlySet<string>; top: number };

export function ColourRow({ eaten, fresh, top }: ColourRowProps) {
  const ink = usePlanInk();
  const freshList = weekColours.filter((colour) => fresh.has(colour.id)).map((colour) => colour.id);
  return (
    <View
      accessibilityLabel="Colours this week"
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: top,
        paddingTop: 20,
        borderTopWidth: 1.5,
        borderTopColor: ink.tint,
      }}
    >
      {weekColours.map((colour) => (
        <ColourCell
          key={colour.id}
          id={colour.id}
          short={colour.short}
          label={colour.label}
          on={eaten.has(colour.id)}
          freshIndex={freshList.indexOf(colour.id)}
        />
      ))}
    </View>
  );
}
