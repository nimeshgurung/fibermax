import {
  Card,
  Icon,
  Mascot,
  Text,
  mascotSize,
  radius,
  space,
  useTheme,
} from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { LadderRung } from './plan.utils';

const RAIL_WIDTH = mascotSize.small;
const GOAL_DISC = 64;
const TWEAK_DISC = 52;
const DASH = 2;

type RungRowProps = {
  lead: ReactNode;
  title: string;
  note: string;
};

function RungRow({ lead, title, note }: RungRowProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.md }}>
      <View style={{ width: RAIL_WIDTH, alignItems: 'center' }}>{lead}</View>
      <View style={{ flex: 1, gap: space.xxxs }}>
        <Text variant="headline">{title}</Text>
        <Text variant="subheadline" color="textMuted">
          {note}
        </Text>
      </View>
    </View>
  );
}

function Disc({ size, filled, label }: { size: number; filled: boolean; label: string }) {
  const { color } = useTheme();
  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        borderWidth: filled ? 0 : DASH,
        borderStyle: 'dashed',
        borderColor: color.outlineStrong,
        backgroundColor: filled ? color.primary : color.surfaceRaised,
      }}
    >
      <Text variant="subheadline" emphasized color={filled ? 'onPrimary' : 'textAccent'}>
        {label}
      </Text>
    </View>
  );
}

function Rung({ rung }: { rung: LadderRung }) {
  if (rung.kind === 'goal') {
    return (
      <RungRow
        lead={<Disc size={GOAL_DISC} filled label={`${rung.grams} g`} />}
        title="Your goal"
        note={rung.note}
      />
    );
  }
  if (rung.kind === 'tweak') {
    return (
      <RungRow
        lead={<Disc size={TWEAK_DISC} filled={false} label={`+${rung.tweak.grams}`} />}
        title={rung.tweak.title}
        note={`If it sticks: ${rung.reach} g a day`}
      />
    );
  }
  return (
    <RungRow
      lead={<Mascot size="small" pose="idle" />}
      title={`${rung.grams} g`}
      note="Your usual day, where you started"
    />
  );
}

export function UsualDayLadder({ rungs }: { rungs: readonly LadderRung[] }) {
  const { color } = useTheme();
  return (
    <Card>
      <View style={{ gap: space.md }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.xs }}>
          <Icon name="flag" size="md" color="textAccent" />
          <Text variant="title3">Your usual day</Text>
        </View>
        <View style={{ gap: space.xl }}>
          <View
            style={{
              position: 'absolute',
              top: space.xl,
              bottom: space.xl,
              left: RAIL_WIDTH / 2 - DASH,
              width: DASH * 2,
              borderRadius: radius.full,
              backgroundColor: color.outline,
            }}
          />
          {rungs.map((rung) => (
            <Rung key={rung.kind === 'tweak' ? rung.tweak.id : rung.kind} rung={rung} />
          ))}
        </View>
        <Text variant="footnote" color="textMuted">
          Each tweak you keep for five days becomes a habit and adds a rung. Figures are estimates.
        </Text>
      </View>
    </Card>
  );
}
