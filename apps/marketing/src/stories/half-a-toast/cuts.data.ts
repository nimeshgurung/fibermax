import { sceneClip, type SceneCut } from '../../shared/two-tables';
import { BigYawn, BreakfastForEveryone, OneCrust } from './GutActs.component';
import { Leftovers, SittingDown, TwoJars } from './HomeScenes.component';
import { ParkRun, SchoolGate } from './OutdoorScenes.component';
import { beats } from './timeline.data';

const STORY = 'half-a-toast';

export const scenes: readonly SceneCut[] = [
  {
    from: 0,
    Scene: Leftovers,
    clip: sceneClip(
      STORY,
      'leftovers',
      'In a kitchen a little girl at the table munches her toast while her dad in a teal fleece and backpack leans in, eating the leftover crust and chewing quickly. The yellow wall stays plain.',
    ),
  },
  { from: beats.crust, Scene: OneCrust },
  {
    from: beats.gate,
    Scene: SchoolGate,
    clip: sceneClip(
      STORY,
      'gate',
      'At a school gate the little girl with a purple backpack waves goodbye as she heads inside; her sleepy dad stands by the gate and gives a big yawn, covering his mouth.',
    ),
  },
  { from: beats.yawn, Scene: BigYawn },
  {
    from: beats.night,
    Scene: TwoJars,
    clip: sceneClip(
      STORY,
      'jars',
      'At night in a kitchen the bearded dad spoons oats and berries into glass jars, blinking sleepily, his eyes closing for a moment, then opening again.',
    ),
  },
  {
    from: beats.table,
    Scene: SittingDown,
    clip: sceneClip(
      STORY,
      'table',
      'At a breakfast table the little girl and her dad eat oats with berries together, laughing, then each takes a spoonful and smiles.',
    ),
  },
  { from: beats.feast, Scene: BreakfastForEveryone },
  {
    from: beats.park,
    Scene: ParkRun,
    clip: sceneClip(
      STORY,
      'park',
      'The dad and the little girl run along the winding park path, laughing together. They travel a few steps toward the camera, then slow down and stop before the wooden bench, laughing and catching their breath. Both stay fully in frame. Natural running strides, arms pumping, curls bouncing.',
      { ends: 'move' },
    ),
  },
];
