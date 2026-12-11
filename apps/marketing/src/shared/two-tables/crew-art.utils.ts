import type { Art } from '../storybook';
import { crewCanvas, type CrewId, type CrewLook } from './crew.data';
import { filmArt } from './scene-art.utils';

export function crewArt(film: string, id: CrewId, look: CrewLook): Art {
  const { size, unit } = crewCanvas[id];
  return filmArt(film).sprite(`${id}-${look}`, size, unit);
}
