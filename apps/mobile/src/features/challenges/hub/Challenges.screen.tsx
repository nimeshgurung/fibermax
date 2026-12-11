import { TabScreen, Text, ThemeScope } from '@fibermax/design-system';
import { router } from 'expo-router';
import type { Href } from 'expo-router';
import { View } from 'react-native';
import { SettingsButton } from '@/shared/navigation';
import { useChallenges } from '../challenges.store';
import type { ChallengeId, ChallengesState } from '../challenges.types';
import { MiniColony } from '../gut/MiniColony.component';
import { useChallengeWeek } from '../useChallengeWeek.hook';
import type { ChallengeWeek } from '../week.utils';
import { useSteadyDays } from '../steady/useSteadyDays.hook';
import { hubItems } from './hub.data';
import { HubCard } from './HubCard.component';
import { Beads, CreatorSlots, WeekDots } from './HubPreviews.component';

const CONTENT_TOP = 102;

const routes: Readonly<Record<ChallengeId, Href>> = {
  gut: '/challenges/gut',
  league: '/challenges/league',
  steady: '/challenges/steady',
  creator: '/challenges/creator',
};

function isJoined(id: ChallengeId, state: ChallengesState) {
  if (id !== 'creator') return state.joined[id];
  return state.joined.bean || state.joined.rainbow || state.joined.bifido;
}

function Preview({
  id,
  state,
  week,
}: {
  id: ChallengeId;
  state: ChallengesState;
  week: ChallengeWeek;
}) {
  const steady = useSteadyDays(week);
  if (id === 'gut') return <MiniColony />;
  if (id === 'league') return <Beads kinds={week.plants.map((plant) => plant.kind)} height={10} />;
  if (id === 'steady') return <WeekDots days={steady.mine} />;
  return <CreatorSlots state={state} />;
}

export function ChallengesScreen() {
  const state = useChallenges();
  const week = useChallengeWeek();
  return (
    <ThemeScope scheme="light">
      <TabScreen title="Challenges" trailing={<SettingsButton />} contentTop={CONTENT_TOP}>
        <View style={{ paddingHorizontal: 16, paddingBottom: 24, gap: 16 }}>
          <View style={{ marginHorizontal: 6, marginBottom: 8 }}>
            <Text variant="footnote" color="textMuted" emphasized size={13} leading={15.6}>
              {week.label}
            </Text>
          </View>
          {hubItems.map((item) => (
            <HubCard
              key={item.id}
              item={item}
              joined={isJoined(item.id, state)}
              preview={<Preview id={item.id} state={state} week={week} />}
              onOpen={() => {
                router.push(routes[item.id]);
              }}
            />
          ))}
        </View>
      </TabScreen>
    </ThemeScope>
  );
}
