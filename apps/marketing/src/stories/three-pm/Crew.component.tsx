import { Glow, Poses, storybookColors } from '../../shared/storybook';
import { memberAwake, memberPlace, memberPoses } from './crew-pose.utils';
import { crew, type Cues } from './crew.data';

type CrewProps = { frame: number; cues: Cues };

export function Crew({ frame, cues }: CrewProps) {
  return (
    <>
      {crew.map((member) => (
        <div key={member.id}>
          <Glow
            x={member.x}
            y={member.y - 130}
            size={460}
            color={storybookColors.sun}
            strength={0.5 * memberAwake(member, frame, cues)}
          />
          <Poses
            poses={memberPoses(member, cues)}
            frame={frame}
            at={memberPlace(member, frame, cues)}
          />
        </div>
      ))}
    </>
  );
}
