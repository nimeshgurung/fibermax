import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Grain, Iris, Say, span } from '../../shared/film';
import { Desk } from './Desk.component';
import { Finale } from './Finale.component';
import { Gut } from './Gut.component';
import { beats, lines } from './timeline.data';
import { Tummy, tummySpot } from './Tummy.component';

const palette: PaletteName = 'coral';
const CAPTION_TOP = 286;

function Scene({ frame }: { frame: number }) {
  if (frame < beats.tummy) return <Desk frame={frame} palette={palette} />;
  if (frame < beats.dive[1]) {
    return (
      <>
        <Tummy frame={frame} />
        <Iris open={span(frame, ...beats.dive)} at={tummySpot}>
          <Gut frame={frame} palette={palette} />
        </Iris>
      </>
    );
  }
  if (frame < beats.tote) return <Gut frame={frame} palette={palette} />;
  if (frame < beats.feast) return <Desk frame={frame} palette={palette} />;
  if (frame < beats.after) return <Gut frame={frame} palette={palette} />;
  if (frame < beats.end) return <Desk frame={frame} palette={palette} />;
  return <Finale frame={frame - beats.end} palette={palette} />;
}

export function NeverAloneVideo() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Scene frame={frame} />
      {lines.map((line) => (
        <Say
          key={line.text}
          text={line.text}
          frame={frame}
          window={line.window}
          palette={palette}
          y={CAPTION_TOP}
        />
      ))}
      <Grain frame={frame} />
    </AbsoluteFill>
  );
}
