import { fixedColors } from '@fibermax/design-system/tokens';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Caption, Scene } from '../../shared/brand';
import { EndTitle } from './EndTitle.component';
import { FoodConfetti } from './FoodConfetti.component';
import { GramCounter } from './GramCounter.component';
import { MaxActor } from './MaxActor.component';
import { MealRound } from './MealRound.component';
import { MealSticker } from './MealSticker.component';
import { placedAt, ramp, ringOut, springAt, window } from './motion.utils';
import { SpeechBubble } from './SpeechBubble.component';
import { beats, rounds, videoStage } from './timeline.data';
import {
  gramsAt,
  maxPoseAt,
  mouthAt,
  payoffAt,
  roundAt,
  worldProgress,
} from './video-timeline.utils';

const [firstRound, secondRound] = rounds;

function Counter({ frame, progress }: { frame: number; progress: number }) {
  const shown =
    springAt(frame, firstRound.gulp + 4, { damping: 12, stiffness: 140 }) *
    (1 - ramp(frame, beats.endIn, beats.endIn + 12));
  const pop = rounds.reduce(
    (sum, round) => sum + Math.max(0, ringOut(frame - round.gulp - 46, 1, 5)),
    0,
  );
  return (
    <div
      style={{
        ...placedAt(
          videoStage.max.x,
          videoStage.counterY + 170 * payoffAt(frame),
          `scale(${shown})`,
        ),
        opacity: shown,
      }}
    >
      <GramCounter grams={gramsAt(frame)} progress={progress} pop={pop} />
    </div>
  );
}

function Words({ frame, progress }: { frame: number; progress: number }) {
  const bubble =
    springAt(frame, beats.bubbleIn, { damping: 10, stiffness: 170 }) *
    (1 - ramp(frame, beats.bubbleOut - 8, beats.bubbleOut));
  const hungry = window(frame, beats.hungryIn, beats.hungryOut, 10);
  const glowing = window(frame, beats.glowingIn, beats.glowingOut, 10);
  return (
    <>
      <div
        style={{
          ...placedAt(540, videoStage.captionY, `translateY(${(1 - hungry) * 24}px)`),
          opacity: hungry,
          width: 1000,
        }}
      >
        <Caption text="Max is hungry." size="title" progress={progress} />
      </div>
      <div style={placedAt(860, 210)}>
        <SpeechBubble text="More?" reveal={bubble} />
      </div>
      <div
        style={{
          ...placedAt(
            540,
            1290,
            `translateY(${(1 - glowing) * 30}px) scale(${0.9 + 0.1 * glowing})`,
          ),
          opacity: glowing,
          width: 1000,
        }}
      >
        <Caption text="Max is glowing." size="hero" progress={progress} />
      </div>
    </>
  );
}

const landedStickers = [
  { round: firstRound, x: 290, y: 1700, rotate: -12, start: secondRound.gulp + 34 },
  { round: secondRound, x: 800, y: 1690, rotate: 10, start: secondRound.gulp + 42 },
];

function LandedStickers({ frame }: { frame: number }) {
  return (
    <>
      {landedStickers.map((sticker) => {
        const land = springAt(frame, sticker.start, { damping: 11, stiffness: 120 });
        const transform = `translateY(${(1 - land) * 700}px) rotate(${sticker.rotate * land}deg)`;
        return (
          <div key={sticker.start} style={placedAt(sticker.x, sticker.y, transform)}>
            <MealSticker meal={sticker.round.meal} size={400} lift={1} />
          </div>
        );
      })}
    </>
  );
}

function EndPieces({ frame }: { frame: number }) {
  const title = springAt(frame, beats.endIn + 14, { damping: 16, stiffness: 110 });
  const line = springAt(frame, beats.endIn + 30, { damping: 16, stiffness: 110 });
  return (
    <div style={placedAt(540, 1360)}>
      <EndTitle reveal={title} lineReveal={line} />
    </div>
  );
}

export function SnapItVideo() {
  const frame = useCurrentFrame();
  const progress = worldProgress(frame);
  const flash = Math.max(...rounds.map((round) => roundAt(frame, round).finder.flash));
  return (
    <Scene progress={progress}>
      <FoodConfetti
        origin={mouthAt(firstRound.gulp)}
        elapsed={frame - firstRound.gulp}
        count={12}
        power={0.8}
        seed="first"
      />
      <FoodConfetti
        origin={mouthAt(secondRound.gulp)}
        elapsed={frame - secondRound.gulp}
        count={34}
        power={1.45}
        seed="second"
      />
      <MaxActor {...maxPoseAt(frame)} progress={progress} />
      <Counter frame={frame} progress={progress} />
      {rounds.map((round) => (
        <MealRound key={round.plateIn} frame={frame} round={round} />
      ))}
      <Words frame={frame} progress={progress} />
      <LandedStickers frame={frame} />
      {frame >= beats.endIn ? <EndPieces frame={frame} /> : null}
      <AbsoluteFill style={{ background: fixedColors.white, opacity: 0.35 * flash }} />
    </Scene>
  );
}
