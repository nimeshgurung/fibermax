import {
  Card,
  ProgressSquiggle,
  Text,
  TickMark,
  mix,
  radius,
  useCountUp,
  withAlpha,
} from '@fibermax/design-system';
import { View } from 'react-native';
import type { ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { milestoneView, thousands } from '../challenges.utils';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { useBumpOn } from '../kit/usePop.hook';

const SCALE = 1000;

function milestoneLooks(ink: ReturnType<typeof useChallengeInk>) {
  const ring: ViewStyle['boxShadow'] = [
    {
      offsetX: 0,
      offsetY: 0,
      blurRadius: 0,
      spreadDistance: 1.5,
      inset: true,
      color: withAlpha(ink.deep, 0.4),
    },
  ];
  return {
    done: {
      background: mix(ink.deep, ink.white, 0.86),
      colour: ink.number,
      grow: 0,
      ring: undefined,
    },
    next: { background: ink.white, colour: ink.ink, grow: 1, ring },
    after: {
      background: withAlpha(ink.ink, 0.06),
      colour: withAlpha(ink.ink, 0.62),
      grow: 0,
      ring: undefined,
    },
  };
}

function Milestone({
  label,
  state,
  toGo,
}: {
  label: string;
  state: 'done' | 'next' | 'after';
  toGo?: number;
}) {
  const ink = useChallengeInk();
  const looks = milestoneLooks(ink)[state];
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        flexGrow: looks.grow,
        flexShrink: 1,
        minWidth: 0,
        paddingVertical: 6,
        paddingLeft: 8,
        paddingRight: 10,
        borderRadius: radius.full,
        backgroundColor: looks.background,
        boxShadow: looks.ring,
      }}
    >
      {state === 'done' ? <TickMark size={13} colour={looks.colour} /> : null}
      <Text
        variant="caption1"
        emphasized
        ink={looks.colour}
        size={12}
        leading={13}
        numberOfLines={1}
      >
        {label}
      </Text>
      {toGo === undefined ? null : (
        <View style={{ marginLeft: 'auto' }}>
          <Text
            variant="caption1"
            emphasized
            ink={ink.number}
            size={12}
            leading={13}
            tabularNumbers
            numberOfLines={1}
          >
            {`${thousands(toGo)} to go`}
          </Text>
        </View>
      )}
    </View>
  );
}

export function GutTally({ total, top, unlocks }: { total: number; top: number; unlocks: number }) {
  const ink = useChallengeInk();
  const shown = useCountUp(total, 'quick');
  const view = milestoneView(total);
  const bump = useBumpOn(unlocks, 1.04);
  return (
    <Animated.View style={[{ position: 'absolute', zIndex: 3, left: 16, right: 16, top }, bump]}>
      <Card style={{ paddingTop: 14, paddingHorizontal: 18, paddingBottom: 14, borderRadius: 28 }}>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
          <Text
            variant="display"
            ink={ink.number}
            size={30}
            leading={30}
            tracking={-0.03}
            tabularNumbers
          >
            {thousands(shown)}
          </Text>
          <Text variant="footnote" emphasized color="textMuted" size={13} leading={15.6}>
            plants fed together this month
          </Text>
        </View>
        <View style={{ marginTop: 8, marginBottom: 6 }}>
          <ProgressSquiggle
            grams={view.progress * SCALE}
            goal={SCALE}
            accessibilityLabel={`${thousands(view.toGo)} plants until ${view.next}`}
          />
        </View>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <Milestone label={view.done} state="done" />
          <Milestone label={view.next} state="next" toGo={view.toGo} />
          {view.after ? <Milestone label={view.after} state="after" /> : null}
        </View>
      </Card>
    </Animated.View>
  );
}
