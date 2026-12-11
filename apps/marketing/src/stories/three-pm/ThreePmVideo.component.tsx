import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Grain, NarratorMax, shown, StickerCaption, TimeChip } from '../../shared/film';
import { storybookColors } from '../../shared/storybook';
import { EndScene } from './EndScene.component';
import { GutAsleep, GutDrip, GutFeast } from './GutActs.component';
import { KitchenScene } from './KitchenScene.component';
import { OfficeBright } from './OfficeBright.component';
import { OfficeCoffee, OfficeSlump } from './OfficeDesk.component';
import { beats, captions, clocks, narration } from './timeline.data';

const hops = captions.map((caption) => caption.window[0]);

function Scene({ frame }: { frame: number }) {
  if (frame < beats.asleep) return <OfficeSlump frame={frame} />;
  if (frame < beats.coffee) return <GutAsleep frame={frame - beats.asleep} />;
  if (frame < beats.drip) return <OfficeCoffee frame={frame - beats.coffee} />;
  if (frame < beats.evening) return <GutDrip frame={frame - beats.drip} />;
  if (frame < beats.feast) return <KitchenScene frame={frame - beats.evening} />;
  if (frame < beats.dayNine) return <GutFeast frame={frame - beats.feast} />;
  return <OfficeBright frame={frame - beats.dayNine} />;
}

export function ThreePmVideo() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: storybookColors.page }}>
      {frame < beats.end + 10 ? <Scene frame={frame} /> : null}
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
  );
}
