import { sceneClip, type SceneCut } from '../../shared/two-tables';
import { NothingChanged, OneThing } from './GutActs.component';
import { AddingBerries, MondayNote, StillGoing, ThursdayNight } from './KitchenScenes.component';
import { beats } from './timeline.data';

const STORY = 'monday-promise';

export const scenes: readonly SceneCut[] = [
  {
    from: 0,
    Scene: MondayNote,
    clip: sceneClip(
      STORY,
      'note',
      'In a kitchen a woman with grey-streaked hair in a lime green fluffy dressing gown stands by the fridge, gestures proudly at the note on its door, then nods firmly with a determined little fist.',
      { ends: 'pose', anchor: 'last' },
    ),
  },
  {
    from: beats.night,
    Scene: ThursdayNight,
    clip: sceneClip(
      STORY,
      'thursday',
      'At night the woman in the lime dressing gown stands at the open glowing fridge eating a slice of bread, then glances sideways, a little guilty.',
    ),
  },
  { from: beats.asleep, Scene: NothingChanged },
  {
    from: beats.berries,
    Scene: AddingBerries,
    clip: sceneClip(
      STORY,
      'berries',
      'The woman in the lime dressing gown picks berries from a bowl and drops them one by one onto a slice of toast on the table, smiling.',
    ),
  },
  { from: beats.oneThing, Scene: OneThing },
  {
    from: beats.thursday,
    Scene: StillGoing,
    clip: sceneClip(
      STORY,
      'still-going',
      'The woman in the lime dressing gown spoons beans onto her toast, hums happily with her eyes closed, then spoons some more.',
    ),
  },
];
