import { useCurrentFrame } from 'remotion';
import { FilmFrame, type SceneCut } from '../../shared/two-tables';
import { HalfEmpty, SoupPours } from './GutActs.component';
import { Cooking, NoodlesAlone, SetTable } from './HomeScenes.component';
import { beats, script } from './timeline.data';

const scenes: readonly SceneCut[] = [
  { from: 0, Scene: NoodlesAlone },
  { from: beats.lonely, Scene: HalfEmpty },
  { from: beats.cook, Scene: Cooking },
  { from: beats.pour, Scene: SoupPours },
  { from: beats.table, Scene: SetTable },
];

export function GransSoupVideo() {
  const frame = useCurrentFrame();
  return <FilmFrame frame={frame} script={script} scenes={scenes} />;
}
