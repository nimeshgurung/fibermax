import { ThemeScope } from '@fibermax/design-system';
import { ChallengePage, PageSub } from '../kit/ChallengePage.component';
import { MaxHero } from '../kit/MaxHero.component';
import { CupsCard, FriendsCard, TodayCard } from './SteadyCards.component';
import { useSteady } from './useSteady.hook';

export function SteadyScreen() {
  const { week, days, hero, action, tapDay, hitBeat, joined } = useSteady();
  return (
    <ThemeScope scheme="light">
      <ChallengePage
        title="Consistency Maxxing"
        sub={<PageSub text="Days you hit your own target" />}
        cta={action}
      >
        <MaxHero hero={hero} />
        <CupsCard week={week} mine={days.mine} hitBeat={hitBeat} onDay={tapDay} />
        {joined ? <TodayCard week={week} /> : null}
        <FriendsCard rows={days.rows} />
      </ChallengePage>
    </ThemeScope>
  );
}
