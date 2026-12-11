import { AbsoluteFill } from 'remotion';
import { Grain, MaxPaletteContext, NarratorMax, shown, StickerCaption, TimeChip } from '../film';
import { storybookColors } from '../storybook';
import type { FilmScript } from './film-script.types';
import { CutScene, SCENE_TAIL, type SceneCut } from './SceneCuts.component';
import { StickerEnd } from './StickerEnd.component';

type FilmFrameProps = { frame: number; script: FilmScript; scenes: readonly SceneCut[] };

const FLASH = { before: 6, after: 8, fade: 6, peak: 0.5 };

export function FilmFrame({ frame, script, scenes }: FilmFrameProps) {
  const hops = script.captions.map((caption) => caption.window[0]);
  return (
    <MaxPaletteContext value={script.palette}>
      <AbsoluteFill style={{ background: storybookColors.page }}>
        {frame < script.end + SCENE_TAIL ? (
          <CutScene cuts={scenes} frame={frame} end={script.end + SCENE_TAIL} />
        ) : null}
        {script.flashes.map((at) => (
          <AbsoluteFill
            key={at}
            style={{
              opacity: FLASH.peak * shown(frame, at - FLASH.before, at + FLASH.after, FLASH.fade),
              background: storybookColors.sun,
            }}
          />
        ))}
        {script.narration.map((part) => (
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
        {script.clocks.map((clock) => (
          <TimeChip key={clock.id} steps={clock.steps} frame={frame} window={clock.window} />
        ))}
        {script.captions.map((caption) => (
          <StickerCaption
            key={caption.lines.join(' ')}
            lines={caption.lines}
            frame={frame}
            window={caption.window}
            tones={caption.tones}
            narrator={caption.narrator}
          />
        ))}
        {frame >= script.end ? (
          <StickerEnd
            frame={frame - script.end}
            length={script.total - script.end}
            lines={script.endLines}
          />
        ) : null}
        <Grain frame={0} amount={0.05} vignette={0.05} />
      </AbsoluteFill>
    </MaxPaletteContext>
  );
}
