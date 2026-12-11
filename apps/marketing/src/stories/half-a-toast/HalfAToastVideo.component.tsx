import { useCurrentFrame } from 'remotion';
import { FilmFrame, type SceneCut } from '../../shared/two-tables';
import { BigYawn, BreakfastForEveryone, OneCrust } from './GutActs.component';
import { Leftovers, SittingDown, TwoJars } from './HomeScenes.component';
import { ParkRun, SchoolGate } from './OutdoorScenes.component';
import { beats, script } from './timeline.data';

const scenes: readonly SceneCut[] = [
  { from: 0, Scene: Leftovers },
  { from: beats.crust, Scene: OneCrust },
  { from: beats.gate, Scene: SchoolGate },
  { from: beats.yawn, Scene: BigYawn },
  { from: beats.night, Scene: TwoJars },
  { from: beats.table, Scene: SittingDown },
  { from: beats.feast, Scene: BreakfastForEveryone },
  { from: beats.park, Scene: ParkRun },
];

export function HalfAToastVideo() {
  const frame = useCurrentFrame();
  return <FilmFrame frame={frame} script={script} scenes={scenes} />;
}
