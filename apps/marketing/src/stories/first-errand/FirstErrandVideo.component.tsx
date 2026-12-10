import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Scene } from '../../shared/brand';
import { worldProgress } from './errand-camera.utils';
import { beats, errandLayout } from './errand.constants';
import { EndCard } from './EndCard.component';
import { JourneyOverlay } from './JourneyOverlay.component';
import { JourneyWorld } from './JourneyWorld.component';
import { clamp } from './max-motion.utils';

export function FirstErrandVideo() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const layout = errandLayout(width, height);
  const progress = worldProgress(frame);
  const endCard = interpolate(frame, [beats.endCard, beats.endCard + 14], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {endCard < 1 ? (
        <Scene progress={progress}>
          <JourneyWorld layout={layout} frame={frame} progress={progress} />
          <JourneyOverlay layout={layout} frame={frame} progress={progress} />
        </Scene>
      ) : null}
      {endCard > 0 ? (
        <AbsoluteFill style={{ opacity: endCard }}>
          <EndCard layout={layout} age={frame - beats.endCard} />
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
}
