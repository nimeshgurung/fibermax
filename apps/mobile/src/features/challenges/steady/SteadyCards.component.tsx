import { Card, ProgressSquiggle, Text } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { DayMark, DaysRow } from '../challenges.types';
import { daysHit } from '../challenges.utils';
import { WeekDots } from '../hub/HubPreviews.component';
import { Avatar } from '../kit/Avatar.component';
import { Sparks } from '../kit/Sparks.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { useBumpOn, usePop } from '../kit/usePop.hook';
import type { ChallengeWeek } from '../week.utils';
import { DayCup } from './DayCup.component';
import { Strike } from './Strike.component';
import { cupSize } from './steady.motion';

type CupsCardProps = {
  week: ChallengeWeek;
  mine: readonly DayMark[];
  hitBeat: number;
  onDay: (index: number) => void;
};

const CARD_INSET = 16;

export function CupsCard({ week, mine, hitBeat, onDay }: CupsCardProps) {
  const ink = useChallengeInk();
  const hit = daysHit(mine);
  const bump = useBumpOn(hitBeat, 1.2);
  const [rowWidth, setRowWidth] = useState(0);
  const cupX = 4 + cupSize.day / 2 + (week.today * (rowWidth - 8 - cupSize.day)) / 6;
  return (
    <Card style={{ paddingTop: 20, paddingHorizontal: CARD_INSET, paddingBottom: CARD_INSET }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 4 }}>
        <Animated.View style={bump}>
          <Text variant="hero" ink={ink.number} size={54} leading={50} tabularNumbers>
            {hit}
          </Text>
        </Animated.View>
        <View>
          <Text variant="callout" emphasized size={16} leading={19}>
            {hit === 1 ? 'day hit this week' : 'days hit this week'}
          </Text>
          <View style={{ marginTop: 2 }}>
            <Text variant="subheadline" color="textMuted" size={13} leading={17.5}>
              {`Target ${week.target} g`}
            </Text>
          </View>
        </View>
      </View>
      <View
        onLayout={(event) => {
          setRowWidth(event.nativeEvent.layout.width);
        }}
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginTop: 30,
          paddingHorizontal: 4,
        }}
      >
        {week.days.map((day) => (
          <DayCup
            key={day.key}
            day={day}
            mark={mine[day.index] ?? null}
            today={day.index === week.today}
            target={week.target}
            hitBeat={hitBeat}
            onPress={() => {
              onDay(day.index);
            }}
          />
        ))}
        {hitBeat ? (
          <Sparks
            burst={{
              id: hitBeat,
              x: cupX,
              y: 4,
              colour: ink.brand,
              count: 12,
            }}
          />
        ) : null}
      </View>
    </Card>
  );
}

export function TodayCard({ week }: { week: ChallengeWeek }) {
  const ink = useChallengeInk();
  const grams = week.todayGrams;
  const target = week.target;
  const extra = grams - target;
  return (
    <Card style={{ padding: 18 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <Text variant="callout" emphasized size={15} leading={18}>
          {`Today, ${Math.min(grams, target)} of ${target} g`}
        </Text>
        <Text variant="headline" ink={ink.number} emphasized size={15} leading={18}>
          {grams >= target ? 'Done' : `${target - grams} g to go`}
        </Text>
      </View>
      <View style={{ marginTop: 12, marginBottom: 6 }}>
        <ProgressSquiggle
          grams={Math.min(grams, target)}
          goal={target}
          accessibilityLabel={`${Math.min(grams, target)} of ${target} grams today`}
        />
      </View>
      {extra > 0 ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 }}>
          <View>
            <Text variant="footnote" color="textMuted" emphasized size={13} leading={17}>
              {`+${extra} g`}
            </Text>
            <Strike />
          </View>
          <Text variant="footnote" color="textMuted" size={13} leading={17}>
            extra
          </Text>
        </View>
      ) : null}
    </Card>
  );
}

function FriendRow({ row }: { row: DaysRow }) {
  const ink = useChallengeInk();
  const pop = usePop(row.me ? 'me' : null, 0, false);
  const hit = daysHit(row.days);
  return (
    <Animated.View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
          paddingVertical: 9,
          paddingHorizontal: 8,
          borderRadius: 20,
          backgroundColor: row.me ? ink.brandWash : 'transparent',
        },
        pop,
      ]}
    >
      <Avatar name={row.name} kind={row.kind} you={row.me} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <View style={{ marginBottom: 6 }}>
          <Text variant="callout" emphasized size={15} leading={18}>
            {row.name}
          </Text>
        </View>
        <WeekDots days={row.days} size={18} />
      </View>
      <Text variant="footnote" ink={ink.number} emphasized size={14} leading={16}>
        {hit === 1 ? '1 day' : `${hit} days`}
      </Text>
    </Animated.View>
  );
}

export function FriendsCard({ rows }: { rows: readonly DaysRow[] }) {
  return (
    <Card style={{ paddingTop: 20, paddingHorizontal: 14, paddingBottom: 8 }}>
      <View style={{ paddingHorizontal: 4, paddingBottom: 4 }}>
        <Text variant="title3" emphasized size={19} leading={22}>
          Friends, days hit
        </Text>
      </View>
      {rows.map((row) => (
        <FriendRow key={row.name} row={row} />
      ))}
    </Card>
  );
}
