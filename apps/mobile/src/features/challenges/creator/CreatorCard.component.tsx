import type { ComponentProps } from 'react';
import { Card, Pressable, Text, mix, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import type { ChallengesState, CreatorChallenge, CreatorId } from '../challenges.types';
import { thousands } from '../challenges.utils';
import { KindTile } from '../kit/KindTile.component';
import { PillButton } from '../kit/PillButton.component';
import { Tag } from '../kit/Tag.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import type { ChallengeWeek } from '../week.utils';
import { BeanDays, BifidoSlots, RainbowRow } from './CreatorProgress.component';
import { creatorCard } from './creator.utils';
import type { CreatorFresh } from './creator.utils';

type CreatorCardProps = {
  challenge: CreatorChallenge;
  week: ChallengeWeek;
  state: ChallengesState;
  fresh: CreatorFresh | null;
  onJoin: () => void;
  onStep: () => void;
  onSkip: () => void;
};

type FootWords = { lead: string; rest: string } | null;

function FootLine({ foot, count }: { foot: FootWords; count: number }) {
  const ink = useChallengeInk();
  if (!foot) {
    return (
      <Text variant="callout" emphasized size={14} leading={18}>
        {`${thousands(count)} joined`}
      </Text>
    );
  }
  return (
    <Text variant="callout" emphasized size={14} leading={18}>
      <Text variant="callout" ink={ink.number} emphasized size={14} leading={18}>
        {foot.lead}
      </Text>
      {foot.rest}
    </Text>
  );
}

type HeadProps = {
  challenge: CreatorChallenge;
  when: string;
  tag: string;
  on: boolean;
  done: boolean;
  beat: number;
};

function CreatorHead({ challenge, when, tag, on, done, beat }: HeadProps) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 13 }}>
      <KindTile kind={challenge.kind} size={52} />
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text variant="title3" size={21} leading={23} tracking={-0.01}>
          {challenge.title}
        </Text>
        <View style={{ marginTop: 3 }}>
          <Text variant="footnote" color="textMuted" emphasized size={12.5} leading={15}>
            {when}
          </Text>
        </View>
      </View>
      <Tag label={tag} on={on} tick={done} bump={beat} />
    </View>
  );
}

type FootProps = {
  colour: string;
  foot: FootWords;
  count: number;
  button: string | null;
  onPress: () => void;
};

function CreatorFoot({ colour, foot, count, button, onPress }: FootProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 10,
        marginTop: 16,
        paddingTop: 14,
        borderTopWidth: 1.5,
        borderTopColor: withAlpha(colour, 0.14),
      }}
    >
      <View style={{ flex: 1 }}>
        <FootLine foot={foot} count={count} />
      </View>
      {button === null ? null : <PillButton label={button} colour={colour} onPress={onPress} />}
    </View>
  );
}

function SkipLink({ onPress }: { onPress: () => void }) {
  const ink = useChallengeInk();
  return (
    <Pressable
      feedback="mini"
      accessibilityRole="button"
      accessibilityLabel="Skip ahead to Saturday"
      onPress={onPress}
      style={{ alignSelf: 'center', marginTop: 10, padding: 6 }}
    >
      <Text variant="footnote" ink={ink.number} emphasized size={13} leading={15}>
        Skip ahead to Saturday
      </Text>
    </Pressable>
  );
}

function ProgressFor({ id, ...progress }: { id: CreatorId } & ComponentProps<typeof BeanDays>) {
  if (id === 'bean') return <BeanDays {...progress} />;
  if (id === 'rainbow') return <RainbowRow {...progress} />;
  return <BifidoSlots {...progress} />;
}

export function CreatorCard({
  challenge,
  week,
  state,
  fresh,
  onJoin,
  onStep,
  onSkip,
}: CreatorCardProps) {
  const ink = useChallengeInk();
  const colour = ink.chip(challenge.kind);
  const card = creatorCard(challenge, week, state, fresh);
  const progress = { week, state, colour, fresh: card.mine };
  return (
    <Card
      style={{
        paddingTop: 20,
        paddingHorizontal: 18,
        paddingBottom: 18,
        backgroundImage: `linear-gradient(180deg, ${mix(colour, ink.white, 0.88)}, ${ink.white} 58%)`,
      }}
    >
      <CreatorHead
        challenge={challenge}
        when={card.when}
        tag={card.tag}
        on={card.on}
        done={card.done}
        beat={card.beat}
      />
      <View style={{ marginTop: 12 }}>
        <Text variant="subheadline" color="textMuted" size={14} leading={19.6}>
          {challenge.goal}
        </Text>
      </View>
      <View style={{ marginTop: 16 }}>
        <ProgressFor id={challenge.id} {...progress} />
      </View>
      <CreatorFoot
        colour={colour}
        foot={card.foot}
        count={challenge.joinedCount}
        button={card.button}
        onPress={card.joined ? onStep : onJoin}
      />
      {card.skip ? <SkipLink onPress={onSkip} /> : null}
    </Card>
  );
}
