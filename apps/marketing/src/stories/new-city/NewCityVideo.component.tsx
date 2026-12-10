import { lerp, type PaletteName } from '@fibermax/design-system/tokens';
import type { ReactNode } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Dive, EndCard, Say, span } from '../../shared/film';
import { Doorway, doorPerson } from './Doorway.component';
import { Flat, flatPerson } from './Flat.component';
import { Market, marketPerson } from './Market.component';
import { SplitWeeks } from './SplitWeeks.component';
import { Street, type MaxSpot } from './Street.component';
import { beats } from './timeline.data';

const palette: PaletteName = 'thirtyPlants';
const tummyOf = (p: { x: number; y: number; scale: number }) => ({
  x: p.x,
  y: p.y - 280 * p.scale,
});
const linear = (t: number) => t;

function mood(frame: number) {
  const settled = span(frame, beats.settle + 20, beats.settle + 60) * 0.25;
  const weeks = span(frame, beats.montage, beats.door) * 0.35;
  return 0.35 + settled + weeks + span(frame, beats.party, beats.party + 30) * 0.05;
}

function maxSpot(frame: number): MaxSpot {
  if (frame < beats.diveBack[0]) {
    const x = lerp(110, 970, span(frame, ...beats.walk, linear));
    return { move: frame < beats.walk[0] ? 'idle' : 'hop', x, y: 1830, size: 400 };
  }
  if (frame < beats.montage) {
    return { move: frame < beats.settle + 24 ? 'waitHopeful' : 'bow', x: 540, y: 1830, size: 420 };
  }
  if (frame < beats.door) return { move: 'cheer', x: 540, y: 1650, size: 330 };
  return { move: 'dance', x: 540, y: 1850, size: 440 };
}

function street(frame: number) {
  return (
    <Street
      frame={frame}
      palette={palette}
      mood={mood(frame)}
      party={span(frame, beats.party, beats.party + 20)}
      max={maxSpot(frame)}
    />
  );
}

function scene(frame: number): ReactNode {
  const flat = <Flat frame={frame} palette={palette} growAt={[]} smile={false} />;
  const market = <Market frame={Math.max(0, frame - beats.market)} palette={palette} />;
  if (frame < beats.diveOut[0]) {
    return (
      <Dive
        progress={span(frame, ...beats.diveIn)}
        at={tummyOf(flatPerson)}
        outside={flat}
        inside={street(frame)}
      />
    );
  }
  if (frame < beats.market) {
    return (
      <Dive
        progress={1 - span(frame, ...beats.diveOut)}
        at={tummyOf(marketPerson)}
        outside={market}
        inside={street(frame)}
      />
    );
  }
  if (frame < beats.montage) {
    return (
      <Dive
        progress={span(frame, ...beats.diveBack)}
        at={tummyOf(marketPerson)}
        outside={market}
        inside={street(frame)}
      />
    );
  }
  if (frame < beats.door) {
    const week = beats.weeks.filter((at) => frame >= at).length + 1;
    const grown = <Flat frame={frame} palette={palette} growAt={beats.weeks} smile />;
    return <SplitWeeks top={grown} bottom={street(frame)} week={week} palette={palette} />;
  }
  const door = <Doorway frame={frame - beats.door} palette={palette} />;
  return (
    <Dive
      progress={span(frame, ...beats.diveParty)}
      at={tummyOf(doorPerson)}
      outside={door}
      inside={street(frame)}
    />
  );
}

export function NewCityVideo() {
  const frame = useCurrentFrame();
  if (frame >= beats.end) {
    return <EndCard line="Aim for 30 plants a week." frame={frame - beats.end} palette={palette} />;
  }
  return (
    <AbsoluteFill>
      {scene(frame)}
      <Say
        text="New city. Same three takeaways."
        frame={frame}
        window={beats.takeaways}
        palette={palette}
      />
      <Say
        text="Max's street is half empty."
        frame={frame}
        window={beats.halfEmpty}
        palette={palette}
      />
      <Say text="Week one: something new." frame={frame} window={beats.weekOne} palette={palette} />
      <Say
        text="New plants, new neighbours."
        frame={frame}
        window={beats.neighbours}
        palette={palette}
      />
      <Say
        text="Every new plant feeds new microbes."
        frame={frame}
        window={beats.everyPlant}
        palette={palette}
      />
    </AbsoluteFill>
  );
}
