import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Dive, EndCard, Say, span } from '../../shared/film';
import { Hall } from './Hall.component';
import { Kitchen } from './Kitchen.component';
import { RecipeCard } from './RecipeCard.component';
import { Reply } from './Reply.component';
import { beats } from './timeline.data';

const palette: PaletteName = 'goldenFerment';
const tummy = { x: 620, y: 1240 };

function diveAmount(frame: number) {
  if (frame < beats.diveOut[0]) return span(frame, ...beats.diveIn);
  return 1 - span(frame, ...beats.diveOut);
}

function Outside({ frame }: { frame: number }) {
  if (frame < beats.kitchen) return <RecipeCard frame={frame} palette={palette} />;
  if (frame >= beats.reply - 10) return <Reply frame={frame} palette={palette} />;
  return <Kitchen frame={frame} palette={palette} />;
}

export function GransSoupVideo() {
  const frame = useCurrentFrame();
  if (frame >= beats.end) {
    return <EndCard line="Feed your microbes." frame={frame - beats.end} palette={palette} />;
  }
  return (
    <AbsoluteFill>
      <Dive
        progress={diveAmount(frame)}
        at={tummy}
        outside={<Outside frame={frame} />}
        inside={<Hall frame={frame} palette={palette} />}
      />
      <Say text="Found it." frame={frame} window={beats.found} palette={palette} />
      <Say text="Gran's directing." frame={frame} window={beats.directing} palette={palette} />
      <Say text="It's been quiet in here." frame={frame} window={beats.quiet} palette={palette} />
      <Say text="Old friends are back." frame={frame} window={beats.friends} palette={palette} />
      <Say
        text="Some recipes feed more than you."
        frame={frame}
        window={beats.more}
        palette={palette}
      />
    </AbsoluteFill>
  );
}
