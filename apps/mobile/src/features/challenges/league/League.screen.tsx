import { ThemeScope } from '@fibermax/design-system';
import { ChallengePage, PageSub } from '../kit/ChallengePage.component';
import { MaxHero } from '../kit/MaxHero.component';
import { LastWeekCard, LeagueFoot, LeagueTable, PlantsCard } from './LeagueCards.component';
import { leaguePage } from './league.utils';
import { useLeague } from './useLeague.hook';

export function LeagueScreen() {
  const { state, week, people, hero, action, togglePreview, mine } = useLeague();
  const page = leaguePage(state, week, people);
  return (
    <ThemeScope scheme="light">
      <ChallengePage
        title="Variety Maxxing"
        sub={<PageSub text="Most different plants this week" />}
        cta={action}
      >
        <MaxHero hero={hero} />
        {page.lastWeek === null ? null : <LastWeekCard count={mine} rank={page.lastWeek} />}
        <LeagueTable
          people={people}
          tag={page.tag}
          myKinds={week.plants.map((plant) => plant.kind)}
          fresh={state.freshCount}
        />
        {page.plants ? <PlantsCard plants={week.plants} fresh={state.freshCount !== null} /> : null}
        <LeagueFoot preview={state.leaguePreview} onPress={togglePreview} />
      </ChallengePage>
    </ThemeScope>
  );
}
