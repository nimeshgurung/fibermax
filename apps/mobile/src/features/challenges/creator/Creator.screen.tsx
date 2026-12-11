import { ThemeScope } from '@fibermax/design-system';
import { creatorChallenges } from '../challenges.data';
import { ChallengePage, PageSub } from '../kit/ChallengePage.component';
import { MaxHero } from '../kit/MaxHero.component';
import { CreatorCard } from './CreatorCard.component';
import { FinishCard } from './FinishCard.component';
import { useCreator } from './useCreator.hook';

export function CreatorScreen() {
  const { state, week, hero, fresh, finished, join, step, skip, closeFinish } = useCreator();
  return (
    <ThemeScope scheme="light">
      <ChallengePage
        title="Creator challenges"
        sub={<PageSub text="Themed weeks" />}
        overlay={finished ? <FinishCard challenge={finished} onDone={closeFinish} /> : null}
      >
        <MaxHero hero={hero} />
        {creatorChallenges.map((challenge) => (
          <CreatorCard
            key={challenge.id}
            challenge={challenge}
            week={week}
            state={state}
            fresh={fresh}
            onJoin={() => {
              join(challenge);
            }}
            onStep={() => {
              step(challenge);
            }}
            onSkip={skip}
          />
        ))}
      </ChallengePage>
    </ThemeScope>
  );
}
