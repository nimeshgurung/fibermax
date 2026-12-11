import { VerticalGradient } from '@fibermax/design-system';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useChallengeInk } from '../kit/useChallengeInk.hook';
import { CrowdColony } from './CrowdColony.component';
import { useCrowd } from './useCrowd.hook';

const HEIGHT = 64;
const SIDE = 34 + 36;
const SETTLE_MS = 400;

export function MiniColony() {
  const ink = useChallengeInk();
  const width = useWindowDimensions().width - SIDE;
  const [running, setRunning] = useState(true);
  const box = useMemo(() => ({ x0: 8, x1: width - 8, y0: 8, y1: HEIGHT - 8 }), [width]);
  const crowd = useCrowd({
    width,
    height: HEIGHT,
    box,
    count: 110,
    start: 110,
    size: 0.9,
    seed: 3,
    running,
  });
  useEffect(() => {
    const timer = setTimeout(() => {
      setRunning(false);
    }, SETTLE_MS);
    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <View style={{ height: HEIGHT, borderRadius: 18, overflow: 'hidden' }}>
      <VerticalGradient
        style={StyleSheet.absoluteFill}
        stops={[
          { offset: 0, colour: ink.sky },
          { offset: 1, colour: ink.tint },
        ]}
      />
      <CrowdColony picture={crowd.picture} width={width} height={HEIGHT} label="The shared gut" />
    </View>
  );
}
