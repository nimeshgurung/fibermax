import { AbsoluteFill } from 'remotion';
import { Caption, Mascot, Scene } from '../../shared/brand';

export function BrandStingSlide() {
  return (
    <Scene progress={1}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 48 }}>
        <Mascot pose="joy" size={620} />
        <Caption text="Feed Max fibre." size="title" />
      </AbsoluteFill>
    </Scene>
  );
}
