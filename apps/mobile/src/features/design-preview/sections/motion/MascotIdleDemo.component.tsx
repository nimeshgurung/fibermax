import { mascotHop, mascotKick, space, useMascotMotion } from '@fibermax/design-system';
import { useState } from 'react';
import { View } from 'react-native';
import { DemoCard } from './DemoCard.component';
import { MascotFigure } from './MascotFigure.component';
import { PreviewButton } from './PreviewButton.component';

export function MascotIdleDemo() {
  const [tired, setTired] = useState(false);
  const mascot = useMascotMotion({ tired });
  return (
    <DemoCard
      title="Max idles"
      caption="Breathes about every 3 seconds, slower when the day is still low. Kicks squash and stretch on a bouncy spring; hops follow gravity and land with a squash. All of it stops under reduced motion."
      actions={[
        {
          label: 'Poke',
          onPress: () => {
            mascot.kick(mascotKick.poke);
            mascot.hop(mascotHop.poke);
          },
        },
        {
          label: 'Celebrate',
          onPress: () => {
            mascot.hop(mascotHop.joy, mascotHop.joyEcho);
          },
        },
        { label: 'Chew', onPress: mascot.chew },
        {
          label: 'Word heard',
          onPress: () => {
            mascot.kick(mascotKick.wordHit);
          },
        },
        {
          label: 'Shutter',
          onPress: () => {
            mascot.kick(mascotKick.shutter);
          },
        },
      ]}
    >
      <View style={{ alignItems: 'center', paddingTop: space.giant + space.lg }}>
        <MascotFigure motion={mascot} />
      </View>
      <View style={{ flexDirection: 'row' }}>
        <PreviewButton
          label={tired ? 'Tired breathing' : 'Normal breathing'}
          selected={tired}
          onPress={() => {
            setTired((current) => !current);
          }}
        />
      </View>
    </DemoCard>
  );
}
