import { Text } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';
import { weeklyTarget } from '../challenges.data';
import { Beads } from '../hub/HubPreviews.component';
import { Avatar } from '../kit/Avatar.component';
import { Sparks } from '../kit/Sparks.component';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { useBumpOn, usePop } from '../kit/usePop.hook';
import type { BumpStyle } from '../kit/usePop.hook';
import { rowView } from './league.utils';
import type { LeagueLine } from './league.utils';

const reorder = LinearTransition.springify().damping(14).stiffness(140);

function RowDivider() {
  const ink = useChallengeInk();
  return (
    <View
      style={{
        position: 'absolute',
        left: 78,
        right: 8,
        top: 0,
        height: 1.5,
        backgroundColor: ink.tint,
      }}
    />
  );
}

function RowCount({ count, me, bump }: { count: number; me: boolean; bump: BumpStyle }) {
  const ink = useChallengeInk();
  return (
    <Animated.View
      style={[
        { width: 52, flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'baseline' },
        bump,
      ]}
    >
      <Text variant="display" ink={me ? ink.number : ink.ink} size={24} leading={26} tabularNumbers>
        {count}
      </Text>
      <Text variant="caption2" color="textMuted" emphasized size={11} leading={12}>
        /{weeklyTarget}
      </Text>
    </Animated.View>
  );
}

export function LeagueRow({ line }: { line: LeagueLine }) {
  const ink = useChallengeInk();
  const [beadsWidth, setBeadsWidth] = useState(0);
  const { person } = line;
  const view = rowView(line, beadsWidth);
  const pop = usePop(view.popOn, 0, false);
  const bump = useBumpOn(view.bumpOn);
  return (
    <Animated.View layout={reorder}>
      <Animated.View
        accessible
        accessibilityLabel={view.label}
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            paddingVertical: 9,
            paddingHorizontal: 8,
            borderRadius: 20,
            backgroundColor: person.me ? ink.brandWash : 'transparent',
          },
          pop,
        ]}
      >
        {line.divider ? <RowDivider /> : null}
        <View style={{ width: 22, alignItems: 'center' }}>
          <Text
            variant="headline"
            color="textMuted"
            emphasized
            size={16}
            leading={18}
            tabularNumbers
          >
            {person.rank}
          </Text>
        </View>
        <Avatar name={person.name} kind={person.kind} you={person.me} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text variant="callout" emphasized size={15} leading={18}>
            {person.name}
          </Text>
          <View
            style={{ marginTop: 7 }}
            onLayout={(event) => {
              setBeadsWidth(event.nativeEvent.layout.width);
            }}
          >
            <Beads kinds={view.beads} />
            {view.spark ? (
              <Sparks
                burst={{
                  id: view.spark.id,
                  x: view.spark.x,
                  y: 4,
                  colour: ink.chip(view.spark.kind),
                }}
              />
            ) : null}
          </View>
        </View>
        <RowCount count={person.count} me={person.me} bump={bump} />
      </Animated.View>
    </Animated.View>
  );
}
