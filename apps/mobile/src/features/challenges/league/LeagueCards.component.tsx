import { Card, Pressable, Text } from '@fibermax/design-system';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { EatenPlant } from '@/shared/plants';
import { capitalise } from '@/shared/plants';
import type { Ranked } from '../challenges.types';
import { nth } from '../challenges.utils';
import { KindTile } from '../kit/KindTile.component';
import { Tag } from '../kit/Tag.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { usePop } from '../kit/usePop.hook';
import { LeagueRow } from './LeagueRow.component';
import { leagueRows } from './league.utils';

type TableProps = {
  people: readonly Ranked[];
  tag: string;
  myKinds: readonly number[];
  fresh: number | null;
};

export function LeagueTable({ people, tag, myKinds, fresh }: TableProps) {
  return (
    <Card style={{ paddingTop: 20, paddingHorizontal: 14, paddingBottom: 10 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: 4,
          paddingBottom: 8,
        }}
      >
        <Text variant="title3" emphasized size={19} leading={22}>
          Your league
        </Text>
        <Tag label={tag} />
      </View>
      {leagueRows(people, myKinds, fresh).map((line) => (
        <LeagueRow key={line.person.name} line={line} />
      ))}
    </Card>
  );
}

function PlantCell({ plant, fresh }: { plant: EatenPlant; fresh: boolean }) {
  const pop = usePop(fresh ? plant.kind : null, 120, false);
  return (
    <View style={{ width: '25%', alignItems: 'center', gap: 8, marginBottom: 16 }}>
      <Animated.View style={pop}>
        <KindTile kind={plant.kind} size={62} />
      </Animated.View>
      <Text variant="caption1" emphasized size={12} leading={14} align="center" numberOfLines={1}>
        {capitalise(plant.name)}
      </Text>
    </View>
  );
}

export function PlantsCard({ plants, fresh }: { plants: readonly EatenPlant[]; fresh: boolean }) {
  const newestFirst = [...plants].reverse();
  return (
    <Card style={{ paddingTop: 20, paddingHorizontal: 18, paddingBottom: 6 }}>
      <Text variant="title3" emphasized size={19} leading={22}>
        Your plants this week
      </Text>
      <View style={{ marginTop: 6 }}>
        <Text variant="subheadline" color="textMuted" size={13} leading={17.5}>
          {`${plants.length} different plants. Each one feeds its own kind of microbe.`}
        </Text>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 14, marginHorizontal: -4 }}>
        {newestFirst.map((plant, index) => (
          <PlantCell key={plant.kind} plant={plant} fresh={fresh && index === 0} />
        ))}
      </View>
    </Card>
  );
}

export function LastWeekCard({ count, rank }: { count: number; rank: number }) {
  const ink = useChallengeInk();
  return (
    <Card style={{ padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 }}>
      <View style={{ width: 54 }}>
        <Text variant="display" ink={ink.number} size={44} leading={44}>
          {count}
        </Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="callout" emphasized size={16} leading={19}>
          {`Last week you ate ${count} plants`}
        </Text>
        <View style={{ marginTop: 3 }}>
          <Text variant="subheadline" color="textMuted" size={13} leading={17.5}>
            {`${nth(rank)} in your league, and your best week yet. It’s all zeros again now.`}
          </Text>
        </View>
      </View>
    </Card>
  );
}

export function LeagueFoot({ preview, onPress }: { preview: boolean; onPress: () => void }) {
  const ink = useChallengeInk();
  const label = preview ? 'Back to this week' : 'Preview Monday’s reset';
  return (
    <Pressable
      feedback="mini"
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={{ alignSelf: 'center', paddingVertical: 8, paddingHorizontal: 4 }}
    >
      <Text variant="footnote" ink={ink.number} emphasized size={13.5} leading={16}>
        {label}
      </Text>
    </Pressable>
  );
}
