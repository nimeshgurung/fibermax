import { AbsoluteFill, interpolate, spring, useCurrentFrame } from 'remotion';
import { Caption, Scene } from '../../shared/brand';
import { videoFormat } from '../../shared/format';
import { worldProgress } from './drops.utils';
import { beats, storyPalette } from './stage.constants';
import { Stage } from './Stage.component';
import { WeekHeader } from './WeekHeader.component';

const fps = videoFormat.fps;
const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

type CaptionBeatProps = { frame: number; from: number; to: number; text: string; progress: number };

function CaptionBeat({ frame, from, to, text, progress }: CaptionBeatProps) {
  if (frame < from || frame > to) return null;
  const enter = spring({ frame: frame - from, fps, config: { damping: 14, stiffness: 140 } });
  const exit = interpolate(frame, [to - 8, to], [1, 0], clamp);
  return (
    <Caption
      text={text}
      size="title"
      progress={progress}
      palette={storyPalette}
      style={{
        position: 'absolute',
        top: 400,
        left: 90,
        right: 90,
        opacity: enter * exit,
        transform: `translateY(${(1 - enter) * 40}px)`,
      }}
    />
  );
}

function EndCard({ frame }: { frame: number }) {
  const rise = spring({
    frame: frame - beats.endCard - 8,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  const line = spring({
    frame: frame - beats.endCard - 20,
    fps,
    config: { damping: 14, stiffness: 110 },
  });
  return (
    <AbsoluteFill style={{ top: 1290, alignItems: 'center', gap: 28 }}>
      <Caption
        text="FiberMax"
        size="hero"
        palette={storyPalette}
        style={{ opacity: rise, transform: `translateY(${(1 - rise) * 60}px)` }}
      />
      <Caption
        text="Collect 30 plants a week."
        size="line"
        palette={storyPalette}
        style={{ opacity: line, transform: `translateY(${(1 - line) * 40}px)` }}
      />
    </AbsoluteFill>
  );
}

export function ThirtyPlantsVideo() {
  const frame = useCurrentFrame();
  const progress = worldProgress(frame);
  const settle = spring({
    frame: frame - beats.endCard,
    fps,
    config: { damping: 16, stiffness: 80 },
  });
  const headerFade = interpolate(frame, [beats.hug + 4, beats.hug + 16], [1, 0], clamp);
  const headerIn = spring({ frame: frame - 30, fps, config: { damping: 14, stiffness: 120 } });
  return (
    <Scene progress={progress} palette={storyPalette}>
      <AbsoluteFill
        style={{
          transformOrigin: '50% 0%',
          transform: `translateY(${-180 * settle}px) scale(${1 - 0.22 * settle})`,
        }}
      >
        <Stage frame={frame} />
        <WeekHeader
          frame={frame}
          progress={progress}
          style={{ top: 110, opacity: headerIn * headerFade }}
        />
      </AbsoluteFill>
      <CaptionBeat
        frame={frame}
        from={-6}
        to={66}
        text="One empty jar. Seven days."
        progress={progress}
      />
      <CaptionBeat
        frame={frame}
        from={290}
        to={372}
        text="Some days are slow."
        progress={progress}
      />
      <CaptionBeat frame={frame} from={506} to={552} text="Just one more." progress={progress} />
      <EndCard frame={frame} />
    </Scene>
  );
}
