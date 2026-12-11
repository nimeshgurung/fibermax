import { Text, radius } from '@fibermax/design-system';
import { View } from 'react-native';
import { creatorChallenges, weeklyTarget } from '../challenges.data';
import type { ChallengesState, DayMark } from '../challenges.types';
import { markKey } from '../challenges.utils';
import { KindTile } from '../kit/KindTile.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';

export function Beads({ kinds, height = 8 }: { kinds: readonly number[]; height?: number }) {
  const ink = useChallengeInk();
  return (
    <View style={{ flexDirection: 'row', height, gap: 2 }}>
      {Array.from({ length: weeklyTarget }, (_, index) => {
        const kind = kinds[index];
        return (
          <View
            key={index}
            style={{
              flex: 1,
              marginLeft: index > 0 && index % 10 === 0 ? 3 : 0,
              borderRadius: 3,
              backgroundColor: kind === undefined ? ink.soft : ink.chip(kind),
            }}
          />
        );
      })}
    </View>
  );
}

const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const dotLooks = (ink: ReturnType<typeof useChallengeInk>) => ({
  hit: { backgroundColor: ink.deep, borderWidth: 0, opacity: 1 },
  miss: { backgroundColor: ink.tint, borderWidth: 1.5, opacity: 1 },
  later: { backgroundColor: 'transparent', borderWidth: 1.5, opacity: 0.6 },
});

export function WeekDots({ days, size = 22 }: { days: readonly DayMark[]; size?: number }) {
  const ink = useChallengeInk();
  return (
    <View style={{ flexDirection: 'row', gap: size > 20 ? 6 : 5 }}>
      {days
        .map((day, index) => ({ day, key: DAY_KEYS[index] ?? 'day' }))
        .map(({ day, key }) => (
          <View
            key={key}
            style={{
              width: size,
              height: size,
              borderRadius: radius.full,
              borderColor: ink.soft,
              ...dotLooks(ink)[markKey(day)],
            }}
          />
        ))}
    </View>
  );
}

export function CreatorSlots({ state }: { state: ChallengesState }) {
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {creatorChallenges.map((challenge) => (
        <View key={challenge.id} style={{ flex: 1, alignItems: 'center', gap: 6, minWidth: 0 }}>
          <KindTile kind={challenge.kind} size={44} empty={!state.finished[challenge.id]} />
          <Text
            variant="caption2"
            emphasized
            size={11}
            leading={12.6}
            align="center"
            numberOfLines={1}
            color={state.finished[challenge.id] ? 'text' : 'textMuted'}
          >
            {challenge.title}
          </Text>
        </View>
      ))}
    </View>
  );
}
