import { sceneClip, type SceneCut } from '../../shared/two-tables';
import { GutAsleep, GutDrip, GutFeast } from './GutActs.component';
import { KitchenScene } from './KitchenScene.component';
import { OfficeBright } from './OfficeBright.component';
import { OfficeCoffee, OfficeSlump } from './OfficeDesk.component';
import { beats } from './timeline.data';

const STORY = 'three-pm';

export const scenes: readonly SceneCut[] = [
  {
    from: 0,
    Scene: OfficeSlump,
    clip: sceneClip(
      STORY,
      'slump',
      'A tired young woman in a fluffy orange cardigan sits at her office desk, head propped on her hand, eyelids drooping; she slowly nods off, her head sinking as her eyes close.',
    ),
  },
  { from: beats.asleep, Scene: GutAsleep },
  {
    from: beats.coffee,
    Scene: OfficeCoffee,
    clip: sceneClip(
      STORY,
      'coffee',
      'The sleepy young woman at her office desk lifts a white mug, sips her coffee with her eyes closed, then lowers it a little, still drowsy.',
    ),
  },
  { from: beats.drip, Scene: GutDrip },
  {
    from: beats.evening,
    Scene: KitchenScene,
    clip: sceneClip(
      STORY,
      'kitchen',
      'In a sunny kitchen the young woman glances at her phone, sets it aside, picks up a bowl of oats with berries and takes a spoonful, smiling with her eyes closed.',
    ),
  },
  { from: beats.feast, Scene: GutFeast },
  {
    from: beats.dayNine,
    Scene: OfficeBright,
    clip: sceneClip(
      STORY,
      'bright',
      'In a bright office the young woman holds a red apple and smiles, then laughs out loud with her head tipped back and takes a happy bite.',
    ),
  },
];
