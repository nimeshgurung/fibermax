import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Dive, EndCard, Say, span } from '../../shared/film';
import { Bedroom, pageCentre } from './Bedroom.component';
import { CrayonFilters } from './CrayonFilters.component';
import { childTummy, Dinner } from './Dinner.component';
import { PeaFeast } from './PeaFeast.component';
import { StoryPage } from './StoryPage.component';
import { beats } from './timeline.data';

const palette: PaletteName = 'berryViolet';

function BedtimeScene({ frame }: { frame: number }) {
  const into =
    frame < beats.diveOut[0] ? span(frame, ...beats.diveIn) : 1 - span(frame, ...beats.diveOut);
  return (
    <Dive
      progress={into}
      at={pageCentre}
      outside={
        <Bedroom
          frame={frame}
          palette={palette}
          open={span(frame, ...beats.open)}
          refusing={frame >= beats.diveOut[1]}
        />
      }
      inside={<StoryPage frame={frame} palette={palette} from={beats.diveIn[1] - 10} />}
    />
  );
}

function DinnerScene({ frame }: { frame: number }) {
  const into =
    frame < beats.surface[0] ? span(frame, ...beats.diveBack) : 1 - span(frame, ...beats.surface);
  return (
    <Dive
      progress={into}
      at={childTummy}
      outside={<Dinner frame={frame} palette={palette} />}
      inside={<PeaFeast frame={frame} palette={palette} />}
    />
  );
}

export function BedtimeStoryVideo() {
  const frame = useCurrentFrame();
  if (frame >= beats.end) {
    return <EndCard line="Feed your microbes." frame={frame - beats.end} palette={palette} />;
  }
  const dinner = span(frame, ...beats.toDinner);
  return (
    <AbsoluteFill>
      <CrayonFilters />
      {dinner < 1 ? <BedtimeScene frame={frame} /> : null}
      {dinner > 0 ? (
        <AbsoluteFill style={{ opacity: dinner }}>
          <DinnerScene frame={frame} />
        </AbsoluteFill>
      ) : null}
      <Say text="Once upon a tummy..." frame={frame} window={beats.onceUpon} palette={palette} />
      <Say
        text="A tiny crowd lives in you."
        frame={frame}
        window={beats.tinyCrowd}
        palette={palette}
      />
      <Say text="Nope." frame={frame} window={beats.nope} palette={palette} />
      <Say text="For the little ones." frame={frame} window={beats.littleOnes} palette={palette} />
      <Say
        text="Tiny friends. Big appetite."
        frame={frame}
        window={beats.appetite}
        palette={palette}
      />
    </AbsoluteFill>
  );
}
