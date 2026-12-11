import { AbsoluteFill, useCurrentFrame } from 'remotion';
import {
  Grain,
  MaxPaletteContext,
  NarratorMax,
  shown,
  StickerCaption,
  TimeChip,
} from '../../shared/film';
import { storybookColors } from '../../shared/storybook';
import { CutScene, SCENE_TAIL } from '../../shared/two-tables';
import { scenes } from './cuts.data';
import { EndScene } from './EndScene.component';
import { beats, captions, clocks, narration } from './timeline.data';

const SCENE_END = beats.end + SCENE_TAIL;

const hops = captions.map((caption) => caption.window[0]);

export function ThreePmVideo() {
  const frame = useCurrentFrame();
  return (
    <MaxPaletteContext value="goldenFerment">
      <AbsoluteFill style={{ background: storybookColors.page }}>
        {frame < SCENE_END ? <CutScene cuts={scenes} frame={frame} end={SCENE_END} /> : null}
        <AbsoluteFill
          style={{
            opacity: shown(frame, beats.dayNine - 10, beats.dayNine + 12, 10),
            background: storybookColors.sun,
          }}
        />
        {narration.map((part) => (
          <NarratorMax
            key={part.id}
            frame={frame}
            window={part.window}
            side={part.side}
            moods={part.moods}
            hops={hops}
            arrives={part.arrives}
            leaves={part.leaves}
          />
        ))}
        {clocks.map((clock) => (
          <TimeChip key={clock.id} steps={clock.steps} frame={frame} window={clock.window} />
        ))}
        {captions.map((caption) => (
          <StickerCaption
            key={caption.lines.join(' ')}
            lines={caption.lines}
            frame={frame}
            window={caption.window}
            tones={caption.tones}
            narrator={caption.narrator}
          />
        ))}
        {frame >= beats.end ? (
          <EndScene frame={frame - beats.end} length={beats.total - beats.end} />
        ) : null}
        <Grain frame={0} amount={0.05} vignette={0.05} />
      </AbsoluteFill>
    </MaxPaletteContext>
  );
}
