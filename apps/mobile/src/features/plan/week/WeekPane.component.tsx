import { Text } from '@fibermax/design-system';
import { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import type { EatenPlant } from '@/shared/plants';
import { YayPill } from '../progress/YayPill.component';
import { lockHabit, toggleToday } from '../plan.store';
import type { PlanState, PlanTweak } from '../plan.types';
import { projection } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import { useTally } from '../useTally.hook';
import { TweakCard } from './TweakCard.component';
import { useHabitFlip } from './useHabitFlip.hook';
import { VarietyCard } from './VarietyCard.component';

type ProjectionLine = NonNullable<ReturnType<typeof projection>>;

function Projection({ plan }: { plan: PlanState }) {
  const line = projection(plan);
  return line ? <ProjectionText line={line} /> : null;
}

function ProjectionText({ line }: { line: ProjectionLine }) {
  const ink = usePlanInk();
  const tally = useTally(line.grams);
  return (
    <View
      style={{ marginBottom: 16, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center' }}
    >
      <Text variant="headline" size={15} leading={19.5}>
        {line.lead}
        <Text variant="headline" emphasized ink={ink.number} tabularNumbers size={17} leading={17}>
          {`${tally.shown} g`}
        </Text>
        {' a day'}
      </Text>
      {line.reached ? <YayPill label={line.reached} inline /> : null}
    </View>
  );
}

function EmptyWeek({ goalMet }: { goalMet: boolean }) {
  const ink = usePlanInk();
  return (
    <View
      style={{
        padding: 22,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: ink.fade(ink.deep, 0.28),
        borderRadius: 32,
        alignItems: 'center',
      }}
    >
      <View style={{ marginBottom: 4 }}>
        <Text variant="title3" align="center" size={18} leading={21.6}>
          No tweaks this week yet
        </Text>
      </View>
      <Text variant="subheadline" color="mute" align="center" size={14} leading={19.6}>
        {goalMet
          ? 'Your fibre goal is done. Ask Max for a new plant to try.'
          : 'Ask Max for one. Small additions to food you already eat.'}
      </Text>
    </View>
  );
}

type TweakSlotProps = { tweak: PlanTweak; todayIndex: number; onHabit: (id: string) => void };

function TweakSlot({ tweak, todayIndex, onHabit }: TweakSlotProps) {
  const pendingRef = useRef(false);
  const flip = useHabitFlip({
    onTurned: useCallback(() => {
      lockHabit(tweak.id);
    }, [tweak.id]),
    onSettled: useCallback(() => {
      pendingRef.current = false;
      onHabit(tweak.id);
    }, [onHabit, tweak.id]),
  });
  const onToggle = () => {
    if (pendingRef.current) return;
    const result = toggleToday(tweak.id, todayIndex);
    if (result.ticked) flip.nudge();
    if (result.becameHabit) {
      pendingRef.current = true;
      flip.start();
    }
  };
  return (
    <TweakCard
      tweak={tweak}
      todayIndex={todayIndex}
      onToggleToday={onToggle}
      motionStyle={flip.style}
    />
  );
}

type WeekPaneProps = {
  plan: PlanState;
  label: string;
  todayIndex: number;
  plants: readonly EatenPlant[];
  plantGoalMet: boolean;
  fibreGoalMet: boolean;
  freshKinds: ReadonlySet<number>;
  freshColours: ReadonlySet<string>;
  onHabit: (id: string) => void;
};

export function WeekPane(props: WeekPaneProps) {
  const { plan, label, todayIndex, plants, plantGoalMet, fibreGoalMet, onHabit } = props;
  const [shownIds] = useState(() => new Set(plan.tweaks.map((tweak) => tweak.id)));
  const tweaks = plan.tweaks.filter((tweak) => shownIds.has(tweak.id) || tweak.state === 'active');
  return (
    <View>
      <View style={{ marginBottom: 10 }}>
        <Text variant="caption1" color="mute" size={13} leading={13}>
          {label}
        </Text>
      </View>
      <Projection plan={plan} />
      <View style={{ gap: 14 }}>
        {tweaks.length ? (
          tweaks.map((tweak) => (
            <TweakSlot key={tweak.id} tweak={tweak} todayIndex={todayIndex} onHabit={onHabit} />
          ))
        ) : (
          <EmptyWeek goalMet={fibreGoalMet} />
        )}
      </View>
      <VarietyCard
        plants={plants}
        goalMet={plantGoalMet}
        freshKinds={props.freshKinds}
        freshColours={props.freshColours}
      />
    </View>
  );
}
