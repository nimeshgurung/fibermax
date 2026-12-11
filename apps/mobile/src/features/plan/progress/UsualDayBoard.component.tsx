import { Card, Text } from '@fibermax/design-system';
import { useMemo } from 'react';
import { View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { weeklyPlantGoal } from '@/shared/meals';
import type { Board, PlanState, Rung } from '../plan.types';
import { furSaturationFor, layoutBoard, usualGrams } from '../plan.utils';
import { usePlanInk } from '../usePlanInk.hook';
import { useTally } from '../useTally.hook';
import { GoalTile, PedestalMax, StartTile, TweakTile } from './BoardTiles.component';
import { GoalLabel, LabelBox, StartLabel, TweakLabel, YouLabel } from './RungLabels.component';
import { useRungEntrance } from './useRungEntrance.hook';

const BOARD_WIDTH = 318;
const ROAD = 18;
const YOU_LABEL_DROP = 6;

function Road({ board }: { board: Board }) {
  const ink = usePlanInk();
  return (
    <Svg
      width={BOARD_WIDTH}
      height={board.height}
      style={{ position: 'absolute', left: 0, top: 0 }}
      pointerEvents="none"
    >
      <Defs>
        <LinearGradient
          id="plan-road"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1={board.height}
          x2="0"
          y2={board.youY}
        >
          <Stop offset={0} stopColor={ink.brand} />
          <Stop offset={1} stopColor={ink.deep} />
        </LinearGradient>
      </Defs>
      <Path
        d={board.road}
        fill="none"
        stroke={ink.soft}
        strokeWidth={ROAD}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d={board.walked}
        fill="none"
        stroke="url(#plan-road)"
        strokeWidth={ROAD}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d={board.road}
        fill="none"
        stroke={ink.card}
        strokeWidth={3}
        strokeDasharray="0.1 10"
        strokeOpacity={0.95}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

type RungViewProps = { rung: Rung; plan: PlanState; onNext?: () => void; fresh: string | null };

function TweakRung({ rung, plan, fresh }: Omit<RungViewProps, 'onNext'>) {
  const entrance = useRungEntrance(rung.tweak?.id === fresh, true);
  if (!rung.tweak) return null;
  return (
    <>
      <TweakTile
        x={rung.x}
        y={rung.y}
        tweak={rung.tweak}
        ghost={rung.kind === 'ghost'}
        popStyle={entrance.tileStyle}
      />
      <LabelBox y={rung.y} style={entrance.labelStyle}>
        <TweakLabel rung={rung} goal={plan.goal} week={plan.week} />
      </LabelBox>
    </>
  );
}

function YouRung({ rung, plan }: { rung: Rung; plan: PlanState }) {
  const usual = usualGrams(plan);
  const tally = useTally(usual);
  return (
    <>
      <PedestalMax
        x={rung.x}
        y={rung.y}
        saturation={furSaturationFor(usual, plan.goal)}
        proud={plan.habits.length > 0}
      />
      <LabelBox y={rung.middle + YOU_LABEL_DROP}>
        <YouLabel
          shown={tally.shown}
          base={plan.base}
          grams={rung.grams}
          numberStyle={tally.style}
        />
      </LabelBox>
    </>
  );
}

function RungView({ rung, plan, onNext, fresh }: RungViewProps) {
  if (rung.kind === 'start') {
    return (
      <>
        <StartTile x={rung.x} y={rung.y} grams={rung.grams} />
        <LabelBox y={rung.y}>
          <StartLabel rung={rung} />
        </LabelBox>
      </>
    );
  }
  if (rung.kind === 'you') return <YouRung rung={rung} plan={plan} />;
  if (rung.kind === 'goal') {
    return (
      <>
        <GoalTile x={rung.x} y={rung.y} grams={rung.grams} />
        <LabelBox y={rung.y}>
          <GoalLabel
            rung={rung}
            usual={usualGrams(plan)}
            plantGoal={weeklyPlantGoal}
            onNext={onNext}
          />
        </LabelBox>
      </>
    );
  }
  return <TweakRung rung={rung} plan={plan} fresh={fresh} />;
}

type UsualDayBoardProps = {
  plan: PlanState;
  onNext?: () => void;
  freshHabit: string | null;
  footnote?: boolean;
};

export function UsualDayBoard({ plan, onNext, freshHabit, footnote = true }: UsualDayBoardProps) {
  const ink = usePlanInk();
  const board = useMemo(() => layoutBoard(plan), [plan]);
  return (
    <Card
      padding="none"
      elevation="card"
      style={{ paddingTop: 24, paddingHorizontal: 20, paddingBottom: 14, borderRadius: 32 }}
    >
      <View style={{ width: BOARD_WIDTH, height: board.height }}>
        <Road board={board} />
        {board.rungs.map((rung) => (
          <RungView
            key={`${rung.kind}-${rung.tweak?.id ?? ''}`}
            rung={rung}
            plan={plan}
            onNext={onNext}
            fresh={freshHabit}
          />
        ))}
      </View>
      {footnote ? (
        <View
          style={{ marginTop: 6, paddingTop: 14, borderTopWidth: 1.5, borderTopColor: ink.tint }}
        >
          <Text variant="footnote" color="mute" size={12.5} leading={16.88}>
            Each tweak you keep for five days becomes a habit and adds a rung. Figures are
            estimates.
          </Text>
        </View>
      ) : null}
    </Card>
  );
}
