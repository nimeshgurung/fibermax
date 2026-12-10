import { Mascot, SpeechBubble, Text, radius, space, useTheme } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useRef } from 'react';
import { View } from 'react-native';
import { PreviewButton } from '../motion/PreviewButton.component';
import { poseChoices } from './fibre-preview.data';
import { TodaySheet } from './TodaySheet.component';
import { useTodayScene } from './useTodayScene.hook';

export function TodayScene() {
  const { color } = useTheme();
  const maxRef = useRef<MascotHandle>(null);
  const scene = useTodayScene(maxRef);
  return (
    <View style={{ gap: space.md }}>
      <View
        style={{ overflow: 'hidden', borderRadius: radius.xxl, backgroundColor: color.background }}
      >
        <View style={{ alignItems: 'center', paddingTop: space.xxl, gap: space.xxs }}>
          <SpeechBubble text={scene.line} />
          <Mascot ref={maxRef} pose={scene.pose} onPress={scene.poke} />
        </View>
        <TodaySheet scene={scene} />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        <PreviewButton label="Add food" onPress={scene.addFood} />
        <PreviewButton label="Add a photo" onPress={scene.addPhoto} />
        <PreviewButton label="Start again" onPress={scene.startAgain} />
      </View>
      <Text variant="footnote" color="textMuted">
        Max’s pose
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {poseChoices.map((choice) => (
          <PreviewButton
            key={choice.value}
            label={choice.label}
            selected={scene.poseChoice === choice.value}
            onPress={() => {
              scene.setPoseChoice(choice.value);
            }}
          />
        ))}
      </View>
    </View>
  );
}
