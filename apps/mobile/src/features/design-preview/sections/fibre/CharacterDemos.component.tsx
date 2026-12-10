import {
  Mascot,
  MascotPortrait,
  SpeechBubble,
  Sticker,
  Text,
  mascotPoses,
  palettes,
  space,
} from '@fibermax/design-system';
import type { MascotHandle, MascotPose, StickerHandle } from '@fibermax/design-system';
import { useRef, useState } from 'react';
import { View } from 'react-native';
import { DemoCard } from '../motion/DemoCard.component';
import { PreviewButton } from '../motion/PreviewButton.component';

const row = { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm } as const;

export function MascotDemo() {
  const maxRef = useRef<MascotHandle>(null);
  const [pose, setPose] = useState<MascotPose>('idle');
  return (
    <DemoCard
      title="Max"
      caption="Four poses, tinted to the palette. His fur is grey when the day is empty and fills with colour as fibre comes in. Tap him to poke."
      actions={[
        { label: 'Hop', onPress: () => maxRef.current?.hop() },
        { label: 'Chew', onPress: () => maxRef.current?.chew() },
        { label: 'Poke', onPress: () => maxRef.current?.poke() },
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center' }}>
        <Mascot pose={pose} size="small" />
        <Mascot ref={maxRef} pose={pose} onPress={() => maxRef.current?.hop()} />
      </View>
      <View style={row}>
        {mascotPoses.map((option) => (
          <PreviewButton
            key={option}
            label={option}
            selected={pose === option}
            onPress={() => {
              setPose(option);
            }}
          />
        ))}
      </View>
    </DemoCard>
  );
}

export function PortraitDemo() {
  return (
    <DemoCard
      title="Max in each palette"
      caption="A still portrait of Max in a palette's own colours, whatever the current theme. Used in the theme picker."
    >
      <View style={row}>
        {Object.values(palettes).map((palette) => (
          <View key={palette.name} style={{ alignItems: 'center', gap: space.xxs }}>
            <MascotPortrait palette={palette} dimension={72} />
            <Text variant="caption1" color="textMuted">
              {palette.label}
            </Text>
          </View>
        ))}
      </View>
    </DemoCard>
  );
}

export function SpeechBubbleDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <DemoCard
      title="Speech bubble"
      caption="What Max says. It fades in and out and is announced to VoiceOver."
      actions={[
        {
          label: visible ? 'Hide' : 'Show',
          onPress: () => {
            setVisible((shown) => !shown);
          },
        },
      ]}
    >
      <View style={{ alignItems: 'center', paddingVertical: space.md }}>
        <SpeechBubble text="Better. Keep it coming." visible={visible} />
      </View>
    </DemoCard>
  );
}

export function StickerDemo() {
  const stickerRef = useRef<StickerHandle>(null);
  return (
    <DemoCard
      title="Photo sticker"
      caption="A photo cut out as a round sticker with a white edge. It lands tipped back, swings flat and settles at a slight tilt."
      actions={[{ label: 'Land sticker', onPress: () => stickerRef.current?.land() }]}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: space.xxl,
          paddingVertical: space.lg,
        }}
      >
        <Sticker ref={stickerRef} size="large" emoji="🥗" family={6} accessibilityLabel="Salad" />
        <Sticker emoji="🍲" family={7} accessibilityLabel="Lentil soup" />
        <Sticker family={2} accessibilityLabel="Pear" />
      </View>
    </DemoCard>
  );
}
