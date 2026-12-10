import { Text } from '@fibermax/design-system';
import type { ReactNode } from 'react';
import { View } from 'react-native';
import type { Swap } from './ask-max.data';
import type { CardActions } from './ask-max.types';
import {
  daysSoFar,
  fitText,
  limitHead,
  suggestHead,
  suggestionAt,
  swapCard,
  swapFit,
} from './ask-max.utils';
import type { AskCard } from './ask-max.utils';
import {
  CardBody,
  CardButton,
  CardButtons,
  CardHead,
  CardSub,
  CardTop,
  FitLine,
  SuggestionBox,
  white,
} from './CardParts.component';
import { GutCard } from './GutCard.component';
import { PlantTile } from './IslandParts.component';
import { VarietyCard, VarietyRow } from './VarietyCard.component';

const STRIKE_TOP = 8.4;

type CardOf<T extends AskCard['type']> = Extract<AskCard, { type: T }>;

type SuggestProps = { card: CardOf<'suggest'>; actions: CardActions };

function TriedEverything({ card, actions }: SuggestProps) {
  return (
    <CardBody>
      <CardTop tag={card.tag} />
      {card.head ? <CardHead>{card.head}</CardHead> : null}
      <CardHead>You’ve tried every swap I know.</CardHead>
      <CardSub>Keep these going. That’s how they become habits.</CardSub>
      <CardButtons>
        <CardButton label="Nice" primary onPress={actions.close} />
      </CardButtons>
    </CardBody>
  );
}

function SuggestButtons({ card, actions, swap }: SuggestProps & { swap: Swap }) {
  const more = card.list.length > 1;
  const next = () => {
    actions.morph({ type: 'suggest', list: card.list, index: card.index + 1, tag: card.tag });
  };
  return (
    <CardButtons>
      <CardButton label={more ? 'Another' : 'Not now'} onPress={more ? next : actions.close} />
      <CardButton
        label="Add"
        primary
        onPress={() => {
          actions.add(swap);
        }}
      />
    </CardButtons>
  );
}

function SuggestAnswer({ card, actions }: SuggestProps) {
  const swap = suggestionAt(card);
  if (!swap) return <TriedEverything card={card} actions={actions} />;
  return (
    <CardBody>
      <CardTop tag={card.tag} />
      <CardHead>{suggestHead(card)}</CardHead>
      <SuggestionBox swap={swap} />
      <FitLine colour={swap.colour}>{fitText(swap, actions.week)}</FitLine>
      {card.note ? <CardSub>{card.note}</CardSub> : null}
      <SuggestButtons card={card} actions={actions} swap={swap} />
    </CardBody>
  );
}

function LimitAnswer({ card, actions }: { card: CardOf<'limit'>; actions: CardActions }) {
  const latest = actions.plan.active.at(-1);
  return (
    <CardBody>
      <CardTop tag={card.tag} />
      <CardHead>{limitHead(actions.plan.pace)}</CardHead>
      <CardSub>Want to swap one instead?</CardSub>
      <View style={{ marginTop: 12, gap: 8 }}>
        {actions.plan.active.map((swap) => (
          <VarietyRow key={swap.id} swap={swap} meta={daysSoFar(actions.plan.days[swap.id] ?? 0)} />
        ))}
      </View>
      <CardButtons>
        <CardButton label="Not now" onPress={actions.close} />
        <CardButton
          label="Swap"
          primary
          onPress={() => {
            actions.morph(
              swapCard(
                actions.plan,
                actions.week,
                latest ? `Swap the ${latest.nick} one for this?` : undefined,
              ),
            );
          }}
        />
      </CardButtons>
    </CardBody>
  );
}

function SwapAnswer({ card, actions }: { card: CardOf<'swap'>; actions: CardActions }) {
  return (
    <CardBody>
      <CardTop tag="Swap" />
      <CardHead>{card.head}</CardHead>
      <View
        style={{
          marginTop: 14,
          marginHorizontal: 4,
          marginBottom: -4,
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <View style={{ marginRight: 9 }}>
          <PlantTile swap={card.old} size="old" />
        </View>
        <Text variant="islandOld" ink={white(0.6)}>
          {'Replaces '}
        </Text>
        <View>
          <Text variant="islandOld" ink={white(0.6)}>
            {card.old.title.toLowerCase()}
          </Text>
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: STRIKE_TOP,
              height: 1.5,
              backgroundColor: white(0.6),
            }}
          />
        </View>
      </View>
      <SuggestionBox swap={card.next} />
      <FitLine colour={card.next.colour}>{swapFit(card.next, card.old, actions.week)}</FitLine>
      <CardButtons>
        <CardButton label="Keep it" onPress={actions.close} />
        <CardButton
          label="Swap"
          primary
          onPress={() => {
            actions.swapIn(card.old, card.next);
          }}
        />
      </CardButtons>
    </CardBody>
  );
}

function HoldAnswer({ actions }: { actions: CardActions }) {
  return (
    <CardBody>
      <CardTop tag="Gut check" />
      <CardHead>Let’s hold here for a week.</CardHead>
      <CardSub>
        Going slowly is what keeps more fibre comfortable. Your tweaks stay as they are.
      </CardSub>
      <View style={{ marginTop: 9, marginHorizontal: 4 }}>
        <Text variant="islandNote" ink={white(0.52)}>
          If it doesn’t settle, it’s worth mentioning to your GP.
        </Text>
      </View>
      <CardButtons>
        <CardButton label="Sounds good" primary onPress={actions.close} />
      </CardButtons>
    </CardBody>
  );
}

type CardView<T extends AskCard['type']> = (props: {
  card: CardOf<T>;
  actions: CardActions;
}) => ReactNode;

const cardViews: { [T in AskCard['type']]: CardView<T> } = {
  suggest: SuggestAnswer,
  limit: LimitAnswer,
  swap: SwapAnswer,
  variety: VarietyCard,
  gut: GutCard,
  hold: HoldAnswer,
};

export function AnswerCard({ card, actions }: { card: AskCard; actions: CardActions }) {
  const Card = cardViews[card.type] as CardView<AskCard['type']>;
  return <Card card={card} actions={actions} />;
}
