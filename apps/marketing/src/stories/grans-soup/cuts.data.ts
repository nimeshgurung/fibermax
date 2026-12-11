import { sceneClip, type SceneCut } from '../../shared/two-tables';
import { HalfEmpty, SoupPours } from './GutActs.component';
import { Cooking, NoodlesAlone, SetTable } from './HomeScenes.component';
import { beats } from './timeline.data';

const STORY = 'grans-soup';

export const scenes: readonly SceneCut[] = [
  {
    from: 0,
    Scene: NoodlesAlone,
    clip: sceneClip(
      STORY,
      'noodles',
      'A young man sits cross-legged on the floor of a dim, half-unpacked flat, eating instant noodles from a pot while looking at his phone, then slurps a mouthful of noodles.',
    ),
  },
  { from: beats.lonely, Scene: HalfEmpty },
  {
    from: beats.cook,
    Scene: Cooking,
    clip: sceneClip(
      STORY,
      'cooking',
      'A young man in a fluffy purple jumper stirs a big pot of lentil soup with a wooden spoon, then lifts the spoon to his mouth, tastes it and closes his eyes happily. On the phone propped on the counter his grandmother laughs. Gentle steam rises from the pot.',
    ),
  },
  { from: beats.pour, Scene: SoupPours },
  {
    from: beats.table,
    Scene: SetTable,
    clip: sceneClip(
      STORY,
      'table',
      'At a table by lamplight the young man eats lentil soup with bread, savouring a spoonful with his eyes closed, while his grandmother smiles and waves on the phone propped beside him.',
    ),
  },
];
