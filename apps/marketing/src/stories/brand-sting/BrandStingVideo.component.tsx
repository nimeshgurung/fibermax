import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Caption, Mascot, Scene } from '../../shared/brand';

export function BrandStingVideo() {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames * 0.7], [0, 1], {
    extrapolateRight: 'clamp',
  });
  return (
    <Scene progress={progress}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', gap: 64 }}>
        <Mascot pose={progress < 0.5 ? 'tired' : 'joy'} size={640} />
        <Caption text="FiberMax" size="hero" progress={progress} />
      </AbsoluteFill>
    </Scene>
  );
}
