import type { ReactNode } from 'react';
import { Poses, Room, sway, type Art, type Pose, type View } from '../storybook';
import { inPlace } from './scene-art.utils';

type Actor = {
  id: string;
  poses: readonly Pose[];
  breath?: number;
  lift?: number;
  slide?: number;
};

type TableauProps = {
  view: View;
  back: Art;
  wall: string;
  frame: number;
  actors: readonly Actor[];
  front?: readonly Pose[];
  under?: ReactNode;
  children?: ReactNode;
};

const BREATH = 0.003;
const PACE = 13;

export function Tableau({ view, back, wall, frame, actors, front, under, children }: TableauProps) {
  const [cover] = front ?? [];
  return (
    <Room view={view} back={back} wall={wall}>
      {under}
      {actors.map((actor, order) => {
        const [first] = actor.poses;
        if (!first) return null;
        const spot = inPlace(first.art);
        return (
          <Poses
            key={actor.id}
            poses={actor.poses}
            frame={frame}
            at={{
              ...spot,
              x: spot.x + (actor.slide ?? 0),
              y: spot.y - (actor.lift ?? 0),
              sy: 1 + (actor.breath ?? BREATH) * sway(frame, PACE, order * 17),
            }}
          />
        );
      })}
      {front && cover ? <Poses poses={front} frame={frame} at={inPlace(cover.art)} /> : null}
      {children}
    </Room>
  );
}
