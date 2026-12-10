import { useCurrentFrame } from 'remotion';
import { videoFormat } from '../../shared/format';
import { dayAt } from './day-state.utils';
import { DayFrame } from './DayFrame.component';

export function GreyToColourVideo() {
  const frame = useCurrentFrame();
  return <DayFrame day={dayAt(frame)} height={videoFormat.height} />;
}
