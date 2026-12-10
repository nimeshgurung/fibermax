import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { stateAt } from './story-timeline.utils';
import { Tableau } from './Tableau.component';
import { quietSpeedRamp } from './timeline.constants';

export function NoGuiltVideo() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const storyFrame = interpolate(frame, quietSpeedRamp.video, quietSpeedRamp.story);
  return <Tableau state={stateAt(storyFrame, fps)} />;
}
