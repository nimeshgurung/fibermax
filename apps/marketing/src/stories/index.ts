import type { StoryDefinition } from '../shared/story';
import { brandSting } from './brand-sting';
import { firstErrand } from './first-errand';
import { greyToColour } from './grey-to-colour';
import { thirtyPlants } from './thirty-plants';
import { snapIt } from './snap-it';
import { noGuilt } from './no-guilt';

export const stories: readonly StoryDefinition[] = [
  brandSting,
  firstErrand,
  greyToColour,
  thirtyPlants,
  snapIt,
  noGuilt,
];
