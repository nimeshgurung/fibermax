import { Glow, Poses, storybookColors } from '../storybook';
import { crewArt } from './crew-art.utils';
import { crewGlow, crewPlace } from './crew-motion.utils';
import { crewIds, seats, type CrewRoles } from './crew.data';

type CrewProps = { film: string; frame: number; roles: CrewRoles };

export function Crew({ film, frame, roles }: CrewProps) {
  return (
    <>
      {crewIds.map((id) => {
        const role = roles[id];
        if (!role || frame < (role.enters ?? 0)) return null;
        const seat = seats[id];
        return (
          <div key={id}>
            <Glow
              x={seat.x}
              y={seat.y - 130}
              size={460}
              color={storybookColors.sun}
              strength={0.5 * crewGlow(role, frame)}
            />
            <Poses
              poses={role.steps.map(([from, look]) => ({ art: crewArt(film, id, look), from }))}
              frame={frame}
              at={crewPlace(seat, role, frame)}
            />
          </div>
        );
      })}
    </>
  );
}
