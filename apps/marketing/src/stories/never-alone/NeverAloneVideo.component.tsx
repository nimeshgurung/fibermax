import type { PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Dive, EndCard, Say, seconds, span, type MaxMove } from '../../shared/film';
import { Banquet } from './Banquet.component';
import { feast } from './banquet.utils';
import { Crumbs } from './Crumbs.component';
import { Office } from './Office.component';
import { beats } from './timeline.data';

const palette: PaletteName = 'tidePool';
const tummy = { x: 540, y: 1300 };

function diveAmount(frame: number) {
  if (frame < beats.diveOut[0]) return span(frame, ...beats.diveIn);
  if (frame < beats.diveBack[0]) return 1 - span(frame, ...beats.diveOut);
  if (frame < beats.surface[0]) return span(frame, ...beats.diveBack);
  return 1 - span(frame, ...beats.surface);
}

function maxMove(frame: number): MaxMove {
  if (frame < beats.crumbs + 20) return 'waitHopeful';
  if (frame < beats.feast) return 'idle';
  return 'cheer';
}

export function NeverAloneVideo() {
  const frame = useCurrentFrame();
  if (frame >= beats.end) {
    return <EndCard line="Feed your crowd." frame={frame - beats.end} palette={palette} />;
  }
  const fed = span(frame, beats.feast, beats.feast + 50);
  const inside = (
    <AbsoluteFill>
      <Banquet
        frame={frame}
        palette={palette}
        mood={0.12 + fed * 0.88}
        cheer={fed}
        join={beats.join}
        drops={feast(beats.feast)}
        max={maxMove(frame)}
      />
      {frame < beats.feast ? <Crumbs frame={frame} from={beats.crumbs} /> : null}
    </AbsoluteFill>
  );
  const outside = (
    <Office
      palette={palette}
      adding={frame < beats.add ? 0 : Math.max(0.01, span(frame, beats.add, beats.add + 40))}
      smile={span(frame, beats.tableForOne[0], beats.tableForOne[0] + 20)}
    />
  );
  return (
    <AbsoluteFill>
      <Dive progress={diveAmount(frame)} at={tummy} outside={outside} inside={inside} />
      <Say
        text="Lunch for one."
        frame={frame}
        window={[seconds(0.4), beats.diveIn[0]]}
        palette={palette}
      />
      <Say text="Not quite." frame={frame} window={beats.quiet} palette={palette} />
      <Say
        text="Trillions of microbes eat with you."
        frame={frame}
        window={beats.trillions}
        palette={palette}
      />
      <Say
        text="Never a table for one."
        frame={frame}
        window={beats.tableForOne}
        palette={palette}
      />
    </AbsoluteFill>
  );
}
