import { easeIn, pop, span } from '../../shared/film';
import type { Guest } from './gut-set.data';
import { beats } from './timeline.data';

type GuestPose = {
  x: number;
  y: number;
  turn: number;
  wide: number;
  tall: number;
  lit: number;
  seen: number;
};

const FAR = { x: 0.86, y: -0.5 };

const phase = (guest: Guest) => guest.x * 0.013 + guest.y * 0.007;

const bump = (frame: number, from: number, length: number) =>
  span(frame, from, from + length * 0.35) * (1 - span(frame, from + length * 0.55, from + length));

function sleepy(guest: Guest, frame: number) {
  const offset = Math.round((1250 - guest.y) / 45);
  const notice = bump(frame, beats.crumbs + 18 + offset, 44);
  const glance = bump(frame, beats.glance + offset, 40);
  const sigh = span(frame, beats.glance + 30 + offset, beats.glance + 48 + offset);
  return {
    turn: Math.sin(frame / 34 + phase(guest)) * 1.2 + notice * 15 - glance * 13 + sigh * 3,
    lift: notice * 0.09 + glance * 0.05 - sigh * 0.07,
    hop: notice * guest.unit * 0.05,
  };
}

function cheering(guest: Guest, frame: number, since: number) {
  const beat = (frame + phase(guest) * 14) / 4.6;
  const settle = 0.55 + 0.45 * Math.exp(-since / 50);
  return {
    turn: Math.sin(beat * 0.5) * 5 * settle,
    lift: Math.max(0, Math.sin(beat)) * 0.035 * settle,
    hop: Math.max(0, Math.sin(beat)) * 0.07 * guest.unit * settle,
  };
}

function arrival(guest: Guest, frame: number) {
  if (guest.arrive === undefined) return { slide: 0, seen: 1 };
  const t = span(frame, guest.arrive, guest.arrive + 18);
  const hops = Math.abs(Math.sin(t * Math.PI * 3)) * (1 - t);
  return { slide: 1 - t, seen: span(frame, guest.arrive, guest.arrive + 6), hops };
}

function squash(guest: Guest, frame: number, start: number) {
  if (frame >= start) {
    const spring = pop(frame, start, 14);
    return { wide: 1.14 - 0.14 * spring, tall: 0.7 + 0.3 * spring };
  }
  const wind = guest.arrive === undefined ? span(frame, start - 5, start, easeIn) : 0;
  return { wide: 1 + 0.14 * wind, tall: 1 - 0.3 * wind };
}

export function guestPose(guest: Guest, frame: number): GuestPose {
  const start = guest.arrive ?? guest.lit;
  const since = frame - start;
  const mood = since >= 0 ? cheering(guest, frame, since) : sleepy(guest, frame);
  const breath = Math.sin(frame / 17 + phase(guest) * 3) * 0.012;
  const press = squash(guest, frame, start);
  const { slide, seen, hops = 0 } = arrival(guest, frame);
  const reach = slide * guest.unit * 1.5;
  return {
    x: guest.x + FAR.x * reach,
    y: guest.y + FAR.y * reach - mood.hop - hops * guest.unit * 0.12,
    turn: mood.turn * guest.side,
    wide: press.wide * (1 - breath - mood.lift * 0.5),
    tall: press.tall * (1 + breath + mood.lift),
    lit: since >= 0 ? 1 : 0,
    seen,
  };
}
