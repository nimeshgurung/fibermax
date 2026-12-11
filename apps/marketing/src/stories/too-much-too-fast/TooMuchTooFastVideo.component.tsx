import { useCurrentFrame } from 'remotion';
import { FilmFrame } from '../../shared/two-tables';
import { scenes } from './cuts.data';
import { script } from './timeline.data';

export function TooMuchTooFastVideo() {
  const frame = useCurrentFrame();
  return <FilmFrame frame={frame} script={script} scenes={scenes} />;
}
