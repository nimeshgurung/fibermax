import { dailyGoalGrams } from '@fibermax/api-contract';
import { Text, useTheme, withAlpha } from '@fibermax/design-system';
import { View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { paceChoices, typicalDailyGrams } from '../onboarding.constants';
import type { Pace } from '../onboarding.constants';
import { weeksToGoal } from '../onboarding.utils';
import { AskPanel } from './AskPanel.component';
import { PaceTile } from './PaceTile.component';
import { SceneButton } from './SceneButton.component';
import { SceneLink } from './SceneLink.component';
import { SceneStep } from './SceneStep.component';
import { useScene } from './scene.context';

type PanelActions = {
  ask: Omit<Parameters<typeof AskPanel>[0], 'shown'>;
  wins: () => void;
  ok: () => void;
  okReady: boolean;
  pick: (pace: Pace) => void;
  start: () => void;
  retry: () => void;
  example: () => void;
};

type PanelData = { baseGrams: number; pace: Pace };

const PANEL = { radius: 32, shadowY: -12, shadowBlur: 40, shadowAlpha: 0.09 } as const;

function TallyLine() {
  return (
    <View style={{ maxWidth: 346 }}>
      <Text variant="sceneLine" color="text" align="center">
        Most people manage about{' '}
        <Text variant="sceneLine" emphasized color="text">{`${typicalDailyGrams} g`}</Text>. The
        goal is <Text variant="sceneLine" emphasized color="text">{`${dailyGoalGrams} g`}</Text>.
      </Text>
    </View>
  );
}

function PaceStep({ data, onPick }: { data: PanelData; onPick: (pace: Pace) => void }) {
  return (
    <>
      <Text variant="sceneQuestion" color="text" align="center" accessibilityRole="header">
        How many new tweaks a week?
      </Text>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
        {paceChoices.map((choice) => (
          <PaceTile
            key={choice.pace}
            name={choice.name}
            perWeek={choice.pace}
            weeks={weeksToGoal({
              baseGrams: data.baseGrams,
              goalGrams: dailyGoalGrams,
              pace: choice.pace,
            })}
            selected={data.pace === choice.pace}
            onSelect={() => {
              onPick(choice.pace);
            }}
          />
        ))}
      </View>
    </>
  );
}

export function ScenePanel({ actions, data }: { actions: PanelActions; data: PanelData }) {
  const { color } = useTheme();
  const { look, sheet } = useScene();
  const style = useAnimatedStyle(() => ({ top: sheet.get() }));
  const at = look.step;

  return (
    <Animated.View
      accessibilityLabel="Getting started"
      style={[
        {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          borderTopLeftRadius: PANEL.radius,
          borderTopRightRadius: PANEL.radius,
          backgroundColor: color.surfaceRaised,
          boxShadow: [
            {
              offsetX: 0,
              offsetY: PANEL.shadowY,
              blurRadius: PANEL.shadowBlur,
              color: withAlpha(color.text, PANEL.shadowAlpha),
            },
          ],
        },
        style,
      ]}
    >
      <SceneStep on={at === 'ask'}>
        <AskPanel shown={at === 'ask'} {...actions.ask} />
      </SceneStep>
      <SceneStep on={at === 'tally'}>
        <TallyLine />
        <SceneButton label="Find easy wins" onPress={actions.wins} />
      </SceneStep>
      <SceneStep on={at === 'tweaks'}>
        <SceneButton label="Sounds good" gap={0} disabled={!actions.okReady} onPress={actions.ok} />
      </SceneStep>
      <SceneStep on={at === 'pace'}>
        <PaceStep data={data} onPick={actions.pick} />
        <SceneButton label="Start my plan" onPress={actions.start} />
      </SceneStep>
      <SceneStep on={at === 'trouble'}>
        <SceneButton label="Try again" gap={0} onPress={actions.retry} />
        <SceneLink label="Use an example" onPress={actions.example} />
      </SceneStep>
    </Animated.View>
  );
}
