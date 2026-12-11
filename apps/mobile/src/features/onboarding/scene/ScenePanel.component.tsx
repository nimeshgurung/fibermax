import { useTheme, withAlpha } from '@fibermax/design-system';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { AskPanel } from './AskPanel.component';
import { SceneButton } from './SceneButton.component';
import { SceneLink } from './SceneLink.component';
import { SignInRow } from './SignInRow.component';
import { SceneStep } from './SceneStep.component';
import { useScene } from './scene.context';

type PanelActions = {
  ask: Omit<Parameters<typeof AskPanel>[0], 'shown'>;
  viewPlan: () => void;
  enter: () => void;
  join: (how: 'up' | 'in') => void;
  planReady: boolean;
  retry: () => void;
  example: () => void;
};

const PANEL = { radius: 32, shadowY: -12, shadowBlur: 40, shadowAlpha: 0.09 } as const;

export function ScenePanel({ actions }: { actions: PanelActions }) {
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
      <SceneStep on={at === 'tweaks'}>
        <SceneButton
          label="View my plan"
          gap={0}
          disabled={!actions.planReady}
          onPress={actions.viewPlan}
        />
      </SceneStep>
      <SceneStep on={at === 'plan'}>
        <SceneButton
          label="Sign up"
          gap={0}
          onPress={() => {
            actions.join('up');
          }}
        />
        <SignInRow
          onPress={() => {
            actions.join('in');
          }}
        />
      </SceneStep>
      <SceneStep on={at === 'join'}>
        <SceneButton label="Continue with Apple" gap={0} onPress={actions.enter} />
        <SceneButton label="Continue with email" gap={12} quiet onPress={actions.enter} />
      </SceneStep>
      <SceneStep on={at === 'trouble'}>
        <SceneButton label="Try again" gap={0} onPress={actions.retry} />
        <SceneLink label="Use an example" onPress={actions.example} />
      </SceneStep>
    </Animated.View>
  );
}
