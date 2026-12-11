import { span } from '../../shared/film';
import { bump, NEVER, sway, type Place, type Pose } from '../../shared/storybook';
import { crewArt, spikeFlinch } from './art.data';
import type { Cues, Member } from './crew.data';

const FLINCH_HOLD = 26;

export function memberPoses(member: Member, cues: Cues): Pose[] {
  const art = crewArt[member.id];
  const poses: Pose[] = [{ art: art.grey, from: 0 }];
  if (member.id === 'spike' && cues.flinch < NEVER) {
    poses.push(
      { art: spikeFlinch, from: cues.flinch },
      { art: art.grey, from: cues.flinch + FLINCH_HOLD },
    );
  }
  if (cues.wake < NEVER) poses.push({ art: art.lit, from: cues.wake + member.delay });
  return poses;
}

export function memberAwake(member: Member, frame: number, cues: Cues): number {
  const at = cues.wake + member.delay;
  return span(frame, at, at + 8);
}

export function memberPlace(member: Member, frame: number, cues: Cues): Place {
  const awake = memberAwake(member, frame, cues);
  const hop = bump(frame, cues.wake + member.delay, 14);
  const jolt = member.id === 'spike' ? bump(frame, cues.flinch, 12) : 0;
  const beat = frame + member.phase * 3;
  return {
    x: member.x + 10 * jolt,
    y: member.y - 40 * hop - 30 * jolt - awake * 9 * Math.abs(sway(beat, 4.5)),
    scale: 1 + 0.1 * hop + 0.05 * jolt,
    turn: awake * 3 * sway(beat, 7) + 7 * jolt,
    sy: 1 + (1 - awake) * 0.022 * sway(beat, 10),
  };
}
