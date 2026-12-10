import { lerp } from '@fibermax/design-system/tokens';
import { span, type PersonPose } from '../../shared/film';
import { beats } from './timeline.data';

export type Hold = 'spoon' | 'pea' | 'none';

type ChildBeat = { pose: Partial<PersonPose>; hold: Hold; peas: number };

const plate = { x: 17, y: -212 };
const mouth = { x: 12, y: -432 };
const restL = { x: -80, y: -212 };
const PEAS = 7;
const EAT = (beats.eats[1] - beats.eats[0]) / 2;

function eating(frame: number): ChildBeat {
  const local = frame - beats.eats[0];
  const bite = Math.floor(local / EAT);
  const t = local - bite * EAT;
  const up = span(t, 0, 12) - span(t, 20, EAT);
  const hand = { x: lerp(plate.x, mouth.x, up), y: lerp(plate.y, mouth.y, up) };
  const chewing = t > 12 && t < 22;
  return {
    pose: {
      sitting: true,
      eyes: bite > 0 && chewing ? 'happy' : 'open',
      mouth: chewing ? (Math.sin(t) > 0 ? 'open' : 'smile') : 'flat',
      armL: restL,
      armR: hand,
    },
    hold: t < 14 ? 'pea' : 'none',
    peas: PEAS - bite - (t > 6 ? 1 : 0),
  };
}

export function childAt(frame: number): ChildBeat {
  if (frame >= beats.notice) {
    return {
      pose: {
        sitting: true,
        eyes: 'happy',
        mouth: 'grin',
        armL: { shoulder: 130, elbow: 20 },
        armR: { shoulder: 130, elbow: 20 },
      },
      hold: 'none',
      peas: 0,
    };
  }
  if (frame >= beats.eats[0]) return eating(Math.min(frame, beats.eats[1] - 1));
  if (frame >= beats.look[0]) {
    return {
      pose: {
        sitting: true,
        eyes: 'down',
        mouth: 'flat',
        lean: 4,
        armL: restL,
        armR: { x: 80, y: -212 },
      },
      hold: 'spoon',
      peas: PEAS,
    };
  }
  const nudge = Math.sin(frame / 5) * 45;
  return {
    pose: {
      sitting: true,
      eyes: 'down',
      mouth: 'flat',
      lookX: nudge / 8,
      armL: restL,
      armR: { x: plate.x + nudge, y: plate.y },
    },
    hold: 'spoon',
    peas: PEAS,
  };
}
