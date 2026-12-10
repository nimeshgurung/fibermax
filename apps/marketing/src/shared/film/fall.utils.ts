export type Fall = {
  at: number;
  x: number;
  from: number;
  land: number;
  time?: number;
  hop?: number;
  drift?: number;
  spin?: number;
};

type FallPose = { x: number; y: number; turn: number; blur: number; landed: boolean };

const BOUNCE = 0.5;
const HOPS = 3;

function hopPose(fall: Fall, since: number) {
  let start = 0;
  let length = (fall.time ?? 14) * 0.62;
  let height = fall.hop ?? 40;
  for (let hop = 0; hop < HOPS; hop++) {
    if (since < start + length) {
      const u = (since - start) / length;
      return { up: height * 4 * u * (1 - u), speed: (height * 4 * Math.abs(1 - 2 * u)) / length };
    }
    start += length;
    length *= BOUNCE + 0.12;
    height *= BOUNCE * BOUNCE;
  }
  return { up: 0, speed: 0 };
}

export function fallPose(fall: Fall, frame: number): FallPose | null {
  const local = frame - fall.at;
  if (local < 0) return null;
  const time = fall.time ?? 14;
  const spin = fall.spin ?? 220;
  const drift = fall.drift ?? 0;
  if (local < time) {
    const u = local / time;
    const speed = (2 * (fall.land - fall.from) * u) / time;
    return {
      x: fall.x - drift * (1 - u),
      y: fall.from + (fall.land - fall.from) * u * u,
      turn: spin * (u - 1),
      blur: speed * 0.14,
      landed: false,
    };
  }
  const since = local - time;
  const settle = 1 - Math.exp(-since / 7);
  const hop = hopPose(fall, since);
  return {
    x: fall.x + drift * 0.6 * settle,
    y: fall.land - hop.up,
    turn: spin * 0.18 * settle,
    blur: hop.speed * 0.12,
    landed: true,
  };
}
