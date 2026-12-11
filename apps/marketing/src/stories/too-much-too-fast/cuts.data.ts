import { sceneClip, type SceneCut } from '../../shared/two-tables';
import { BeanAvalanche, NewFriends } from './GutActs.component';
import { AtTheCounter, ChilliForFriends, SmallBowls } from './KitchenScenes.component';
import { ReachesForThePhone, TooMuchSalad } from './LivingRoom.component';
import { StartSlowApp } from './StartSlowApp.component';
import { beats } from './timeline.data';

const STORY = 'too-much-too-fast';

export const scenes: readonly SceneCut[] = [
  {
    from: 0,
    Scene: TooMuchSalad,
    clip: sceneClip(
      STORY,
      'salad',
      'A young man in a fluffy blue hoodie slumps on the sofa beside a huge empty salad bowl, wincing and holding his full stomach, then opens one eye to peek.',
    ),
  },
  { from: beats.avalanche, Scene: BeanAvalanche },
  {
    from: beats.phone,
    Scene: ReachesForThePhone,
    clip: sceneClip(
      STORY,
      'phone',
      'The young man on the sofa holds up his phone and scrolls with his thumb, looking thoughtful.',
    ),
  },
  { from: beats.app, Scene: StartSlowApp },
  { from: beats.bowls, Scene: SmallBowls },
  {
    from: beats.counter,
    Scene: AtTheCounter,
    clip: sceneClip(
      STORY,
      'counter',
      'At a kitchen counter the young man shrugs with a small smile, then takes a spoonful from a small bowl of oats and chews contentedly.',
    ),
  },
  { from: beats.friends, Scene: NewFriends },
  {
    from: beats.chilli,
    Scene: ChilliForFriends,
    clip: sceneClip(
      STORY,
      'chilli',
      'Three friends laugh around a pot of chilli at a kitchen counter; the young man in the middle stirs the pot, then lifts the spoon and tastes it while his friends laugh.',
    ),
  },
];
