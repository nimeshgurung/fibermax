import { Pressable, Text, hapticForInteraction } from '@fibermax/design-system';
import { useSceneMute } from './useSceneMute.hook';

type SceneLinkProps = { label: string; hidden?: boolean; onPress: () => void };

export function SceneLink({ label, hidden = false, onPress }: SceneLinkProps) {
  const mute = useSceneMute();
  return (
    <Pressable
      feedback="button"
      haptic={hapticForInteraction.selectionChange}
      disabled={hidden}
      onPress={onPress}
      style={{ marginTop: 12, paddingVertical: 6, paddingHorizontal: 10, opacity: hidden ? 0 : 1 }}
    >
      <Text variant="sceneHint" ink={mute}>
        {label}
      </Text>
    </Pressable>
  );
}
