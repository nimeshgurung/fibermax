import { Mascot } from '@fibermax/design-system';
import type { MascotHandle } from '@fibermax/design-system';
import { useEffect, useRef } from 'react';
import { View } from 'react-native';
import type { Hero } from '../challenges.types';
import { SayBubble } from './SayBubble.component';

export function MaxHero({ hero }: { hero: Hero }) {
  const maxRef = useRef<MascotHandle>(null);
  useEffect(() => {
    if (hero.pose === 'joy' && hero.beat > 0) maxRef.current?.hop();
  }, [hero.beat, hero.pose]);
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 112,
        marginTop: -6,
        marginBottom: -6,
        marginLeft: -10,
      }}
    >
      <Mascot ref={maxRef} pose={hero.pose} size="pedestal" />
      <SayBubble text={hero.text} style={{ flex: 1, marginLeft: 6 }} />
    </View>
  );
}
