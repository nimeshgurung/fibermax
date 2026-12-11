import { useCurrentFrame } from 'remotion';
import { FilmFrame, type SceneCut } from '../../shared/two-tables';
import { NothingChanged, OneThing } from './GutActs.component';
import { AddingBerries, MondayNote, StillGoing, ThursdayNight } from './KitchenScenes.component';
import { beats, script } from './timeline.data';

const scenes: readonly SceneCut[] = [
  { from: 0, Scene: MondayNote },
  { from: beats.night, Scene: ThursdayNight },
  { from: beats.asleep, Scene: NothingChanged },
  { from: beats.berries, Scene: AddingBerries },
  { from: beats.oneThing, Scene: OneThing },
  { from: beats.thursday, Scene: StillGoing },
];

export function MondayPromiseVideo() {
  const frame = useCurrentFrame();
  return <FilmFrame frame={frame} script={script} scenes={scenes} />;
}
