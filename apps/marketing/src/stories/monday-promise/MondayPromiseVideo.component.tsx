import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Dive, EndCard, Say, span, type MaxMove } from '../../shared/film';
import { Gut } from './Gut.component';
import { Kitchen } from './Kitchen.component';
import { beats, shots, type InShot, type OutShot, type Shot } from './timeline.data';

const palette: PaletteName = 'coral';
const tummy = { x: 600, y: 1290 };
const DIVE = 16;

const opening: Shot = { kind: 'out', from: 0, to: 1, day: 'MONDAY', prev: 'SUNDAY', set: 'leaves' };

function shotAt(frame: number): Shot {
  return shots.find((shot) => frame >= shot.from && frame < shot.to) ?? opening;
}

function lastOut(before: number): OutShot | undefined {
  return shots.filter((shot): shot is OutShot => shot.kind === 'out' && shot.to <= before).at(-1);
}

function move(shot: InShot, frame: number): MaxMove {
  if (shot.max === 'duck' && frame < beats.fries + 14) return 'idle';
  return shot.max;
}

function Picture({ frame }: { frame: number }) {
  const shot = shotAt(frame);
  if (shot.kind === 'out') return <Kitchen shot={shot} frame={frame} palette={palette} />;
  const inside = <Gut frame={frame} palette={palette} move={move(shot, frame)} />;
  const before = lastOut(shot.from + 1);
  if (!shot.dive || before === undefined || frame >= shot.from + DIVE) return inside;
  return (
    <Dive
      progress={span(frame, shot.from, shot.from + DIVE)}
      at={tummy}
      outside={<Kitchen shot={before} frame={frame} palette={palette} />}
      inside={inside}
    />
  );
}

export function MondayPromiseVideo() {
  const frame = useCurrentFrame();
  if (frame >= beats.end) {
    return <EndCard line="Small adds. Big crowd." frame={frame - beats.end} palette={palette} />;
  }
  return (
    <AbsoluteFill>
      <Picture frame={frame} />
      <Say text="New week. New me." frame={frame} window={beats.newMe} palette={palette} />
      <Say text="Every Wednesday." frame={frame} window={beats.every} palette={palette} />
      <Say text="Feast. Famine. Repeat." frame={frame} window={beats.montage} palette={palette} />
      <Say text="Don't cut. Add." frame={frame} window={beats.cut} palette={palette} />
      <Say text="One small add a day." frame={frame} window={beats.daily} palette={palette} />
      <Say text="Don't eat less. Feed more." frame={frame} window={beats.more} palette={palette} />
    </AbsoluteFill>
  );
}
