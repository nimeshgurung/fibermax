import { span } from '../film';
import { bump, settle, sway, type Place } from '../storybook';
import type { CrewLook, CrewRole, Seat } from './crew.data';

type Manner = { bounce: number; pace: number; lean: number; shiver: number; breath: number };

const manners: Readonly<Record<CrewLook, Manner & { glow: number }>> = {
  grey: { bounce: 0, pace: 4.5, lean: 0, shiver: 0, breath: 0.022, glow: 0 },
  awake: { bounce: 0, pace: 4.5, lean: 1, shiver: 0, breath: 0.016, glow: 0 },
  lit: { bounce: 9, pace: 4.5, lean: 3, shiver: 0, breath: 0, glow: 1 },
  cheer: { bounce: 18, pace: 3.6, lean: 4, shiver: 0, breath: 0, glow: 1 },
  queasy: { bounce: 0, pace: 4.5, lean: 5, shiver: 5, breath: 0.014, glow: 0.4 },
};

const BLEND = 8;
const HOP = 14;
const ENTRY = 14;
const SIDELINE = 640;

function moment(role: CrewRole, frame: number) {
  const past = role.steps.filter(([at]) => frame >= at);
  const [from, look] = past.at(-1) ?? role.steps[0] ?? [0, 'grey'];
  const [, before] = past.at(-2) ?? [0, look];
  return { now: manners[look], was: manners[before], mix: span(frame, from, from + BLEND) };
}

function hopping(role: CrewRole, frame: number): number {
  return role.steps.slice(1).reduce((lift, [from]) => Math.max(lift, bump(frame, from, HOP)), 0);
}

export function crewGlow(role: CrewRole, frame: number): number {
  const { now, was, mix } = moment(role, frame);
  return was.glow + (now.glow - was.glow) * mix;
}

export function crewPlace(seat: Seat, role: CrewRole, frame: number): Place {
  const { now, was, mix } = moment(role, frame);
  const beat = frame + seat.phase * 3;
  const blend = (pick: (manner: Manner) => number) => pick(was) + (pick(now) - pick(was)) * mix;
  const enters = role.enters ?? 0;
  const arrived = role.enters === undefined ? 1 : span(frame, enters, enters + ENTRY, settle);
  const hop = Math.max(
    hopping(role, frame),
    role.enters === undefined ? 0 : bump(frame, enters, 16),
  );
  const side = seat.x < SIDELINE ? -1 : 1;
  return {
    x: seat.x + side * 280 * (1 - arrived) + blend((m) => m.shiver) * sway(beat, 1.1),
    y: seat.y - 40 * hop - blend((m) => m.bounce * Math.abs(sway(beat, m.pace))),
    scale: 1 + 0.1 * hop,
    turn: blend((m) => m.lean) * sway(beat, 7),
    sy: 1 + blend((m) => m.breath) * sway(beat, 10),
    opacity: role.enters === undefined ? 1 : span(frame, enters, enters + 4),
  };
}
