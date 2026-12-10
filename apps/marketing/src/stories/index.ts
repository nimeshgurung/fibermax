import type { StoryDefinition } from '../shared/story';
import { brandSting } from './brand-sting';
import { greyToColour } from './grey-to-colour';
import { snapIt } from './snap-it';
import { noGuilt } from './no-guilt';

export const stories: readonly StoryDefinition[] = [brandSting, greyToColour, snapIt, noGuilt];
