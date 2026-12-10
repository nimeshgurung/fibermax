import type { PaletteName } from '@fibermax/design-system/tokens';
import { FoodChip } from '../../shared/food';
import {
  Crowd,
  easeIn,
  FoodRain,
  GutRoom,
  MaxActor,
  maxLift,
  span,
  type Drop,
} from '../../shared/film';
import { videoFormat } from '../../shared/format';
import { beats } from './timeline.data';
import { clusterMembers, clusters, FALL } from './pea-feast.utils';

type PeaFeastProps = { frame: number; palette: PaletteName };

const MAX_SIZE = 560;
const PEA = 140;
const lastAt = beats.peas[beats.peas.length - 1] ?? 0;

const drops: Drop[] = clusters.slice(0, -1).map((centre, i) => ({
  food: 'peas',
  family: 2,
  at: beats.peas[i] ?? 0,
  x: centre.x,
  land: centre.y,
  gone: (beats.peas[i] ?? 0) + FALL + 10,
}));

function Cluster({
  index,
  frame,
  palette,
}: {
  index: number;
  frame: number;
  palette: PaletteName;
}) {
  const lit = span(frame, (beats.peas[index] ?? 0) + FALL, (beats.peas[index] ?? 0) + FALL + 14);
  const { resident, newcomers } = clusterMembers(index);
  return (
    <Crowd
      members={[...resident, ...newcomers]}
      frame={frame}
      mood={0.1 + lit * 0.9}
      palette={palette}
      cheer={lit * 0.7}
      sleepy={1 - lit}
    />
  );
}

function TrophyPea({ frame, palette }: { frame: number; palette: PaletteName }) {
  const { width, height } = videoFormat;
  if (frame < lastAt) return null;
  const restY = height - 120 - MAX_SIZE - 10;
  const fall = span(frame, lastAt, lastAt + FALL, easeIn);
  const landed = frame >= lastAt + FALL;
  const y = landed
    ? restY - maxLift('trophy', frame - lastAt - FALL, MAX_SIZE)
    : -200 + (restY + 200) * fall;
  return (
    <div style={{ position: 'absolute', left: width / 2 - PEA / 2, top: y - PEA / 2 }}>
      <FoodChip item={{ food: 'peas', family: 2 }} palette={palette} size={PEA} />
    </div>
  );
}

export function PeaFeast({ frame, palette }: PeaFeastProps) {
  const { width, height } = videoFormat;
  const landed = frame >= lastAt + FALL;
  const mood = span(frame, beats.peas[0] + FALL, lastAt + FALL + 10);
  return (
    <GutRoom mood={0.15 + mood * 0.85} palette={palette} frame={frame}>
      {clusters.map((centre, index) => (
        <Cluster key={`${centre.x}-${centre.y}`} index={index} frame={frame} palette={palette} />
      ))}
      <FoodRain drops={drops} frame={frame} palette={palette} size={PEA} />
      <MaxActor
        move={landed ? 'trophy' : 'waitHopeful'}
        frame={landed ? frame - lastAt - FALL : frame}
        at={{ x: width / 2, y: height - 120, size: MAX_SIZE }}
        palette={palette}
      />
      <TrophyPea frame={frame} palette={palette} />
    </GutRoom>
  );
}
