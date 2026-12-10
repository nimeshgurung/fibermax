import { Button, Mascot, SpeechBubble, layout, space } from '@fibermax/design-system';
import type { MascotHandle, MascotPose } from '@fibermax/design-system';
import type { ComponentRef, RefObject } from 'react';
import { router } from 'expo-router';
import { View } from 'react-native';
import { SettingsButton } from '@/shared/navigation';

type ViewHandle = ComponentRef<typeof View>;

type TodaySceneProps = {
  launchRef: RefObject<ViewHandle | null>;
  mouthRef: RefObject<ViewHandle | null>;
  maxRef: RefObject<MascotHandle | null>;
  onPoke: () => void;
  pose: MascotPose;
  line: string;
  onAddFood: () => void;
};

export function TodayScene(props: TodaySceneProps) {
  const { launchRef, mouthRef, maxRef, onPoke, pose, line, onAddFood } = props;
  return (
    <View style={{ paddingHorizontal: layout.screenGutter, gap: space.xs }}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
        <SettingsButton />
      </View>
      <SpeechBubble text={line} />
      <View
        style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}
      >
        <View ref={launchRef} collapsable={false}>
          <Button size="action" icon="plus" label="Add food" onPress={onAddFood} />
        </View>
        <View ref={mouthRef} collapsable={false}>
          <Mascot ref={maxRef} pose={pose} onPress={onPoke} />
        </View>
        <View>
          <Button
            size="action"
            icon="camera"
            variant="secondary"
            label="Add a photo"
            onPress={() => {
              router.push('/camera');
            }}
          />
        </View>
      </View>
    </View>
  );
}
