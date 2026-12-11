import { useCurrentFrame } from 'remotion';
import { FilmFrame, type SceneCut } from '../../shared/two-tables';
import { BeanAvalanche, NewFriends } from './GutActs.component';
import { AtTheCounter, ChilliForFriends, SmallBowls } from './KitchenScenes.component';
import { ReachesForThePhone, TooMuchSalad } from './LivingRoom.component';
import { StartSlowApp } from './StartSlowApp.component';
import { beats, script } from './timeline.data';

const scenes: readonly SceneCut[] = [
  { from: 0, Scene: TooMuchSalad },
  { from: beats.avalanche, Scene: BeanAvalanche },
  { from: beats.phone, Scene: ReachesForThePhone },
  { from: beats.app, Scene: StartSlowApp },
  { from: beats.bowls, Scene: SmallBowls },
  { from: beats.counter, Scene: AtTheCounter },
  { from: beats.friends, Scene: NewFriends },
  { from: beats.chilli, Scene: ChilliForFriends },
];

export function TooMuchTooFastVideo() {
  const frame = useCurrentFrame();
  return <FilmFrame frame={frame} script={script} scenes={scenes} />;
}
