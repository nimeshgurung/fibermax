import { AbsoluteFill } from 'remotion';
import { Caption, Scene } from '../../shared/brand';
import { worldProgress } from './drops.utils';
import { stage, storyPalette } from './stage.constants';
import { Stage } from './Stage.component';
import { WeekHeader } from './WeekHeader.component';

type Framing = { scale: number; top: number; from: number };

type FramedStageProps = { frame: number; framing: Framing };

function FramedStage({ frame, framing }: FramedStageProps) {
  const left = (stage.width - stage.width * framing.scale) / 2;
  const top = framing.top - framing.from * framing.scale;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: stage.width,
        height: stage.height,
        transformOrigin: '0 0',
        transform: `translate(${left}px, ${top}px) scale(${framing.scale})`,
      }}
    >
      <Stage frame={frame} />
    </div>
  );
}

const storyFraming: Framing = { scale: 0.82, top: 424, from: 680 };

const hugFraming: Framing = { scale: 0.66, top: 290, from: 200 };

type StorySlideProps = { frame: number; text: string; framing?: Framing };

function StorySlide({ frame, text, framing = storyFraming }: StorySlideProps) {
  const progress = worldProgress(frame);
  const withHeader = framing === storyFraming;
  return (
    <Scene progress={progress} palette={storyPalette}>
      <FramedStage frame={frame} framing={framing} />
      {withHeader ? (
        <WeekHeader
          frame={frame}
          progress={progress}
          style={{ top: 44, transform: 'scale(0.78)', transformOrigin: '50% 0%' }}
        />
      ) : null}
      <Caption
        text={text}
        size="title"
        progress={progress}
        palette={storyPalette}
        style={{ position: 'absolute', top: withHeader ? 250 : 80, left: 80, right: 80 }}
      />
    </Scene>
  );
}

export function EmptyJarSlide() {
  return <StorySlide frame={60} text="One empty jar. Seven days." />;
}

export function MondaySlide() {
  return <StorySlide frame={140} text="Monday: three plants in." />;
}

export function WednesdaySlide() {
  return <StorySlide frame={268} text="Wednesday: eight in one day!" />;
}

export function SlowDaySlide() {
  return <StorySlide frame={326} text="Some days are slow." />;
}

export function OneMoreSlide() {
  return <StorySlide frame={530} text="Just one more." />;
}

export function FullJarSlide() {
  return <StorySlide frame={628} text="Thirty plants. One full jar." framing={hugFraming} />;
}

const endFraming: Framing = { scale: 0.62, top: 40, from: 200 };

export function EndCardSlide() {
  return (
    <Scene progress={1} palette={storyPalette}>
      <FramedStage frame={628} framing={endFraming} />
      <AbsoluteFill style={{ top: 1070, alignItems: 'center', gap: 24 }}>
        <Caption text="FiberMax" size="hero" palette={storyPalette} />
        <Caption text="Collect 30 plants a week." size="line" palette={storyPalette} />
      </AbsoluteFill>
    </Scene>
  );
}
