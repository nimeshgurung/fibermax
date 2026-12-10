import type { ActorButton } from './TodayActors.component';
import type { ScenePhase } from './today.utils';

type ButtonActions = {
  speak: () => void;
  photo: () => void;
  snap: () => void;
  cancelSpeak: () => void;
  cancelPhoto: () => void;
};

const noop = () => undefined;

function leftButton(phase: ScenePhase, past: boolean, actions: ButtonActions): ActorButton {
  if (phase === 'listen')
    return { icon: 'mic', label: 'Listening', mode: 'gradient', onPress: noop };
  if (phase === 'lens')
    return { icon: 'close', label: 'Cancel', mode: 'plain', onPress: actions.cancelPhoto };
  return { icon: 'mic', label: 'Speak', mode: 'gradient', onPress: actions.speak, dimmed: past };
}

function rightButton(phase: ScenePhase, past: boolean, actions: ButtonActions): ActorButton {
  if (phase === 'listen')
    return { icon: 'close', label: 'Cancel', mode: 'plain', onPress: actions.cancelSpeak };
  if (phase === 'lens')
    return { icon: 'shutter', label: 'Snap', mode: 'shutter', onPress: actions.snap };
  return { icon: 'camera', label: 'Photo', mode: 'plain', onPress: actions.photo, dimmed: past };
}

export function sceneButtons(phase: ScenePhase, past: boolean, actions: ButtonActions) {
  const hidden = phase === 'eat';
  return {
    left: { ...leftButton(phase, past, actions), hidden },
    right: { ...rightButton(phase, past, actions), hidden },
  };
}
