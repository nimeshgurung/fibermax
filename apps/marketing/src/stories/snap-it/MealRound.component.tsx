import { AbsoluteFill } from 'remotion';
import { MealPhoto } from './MealPhoto.component';
import { MealSticker, StickerSlot } from './MealSticker.component';
import { placedAt } from './motion.utils';
import type { Round } from './timeline.data';
import { videoStage } from './timeline.data';
import { roundAt, stickerAt } from './video-timeline.utils';
import { Viewfinder } from './Viewfinder.component';

type MealRoundProps = {
  frame: number;
  round: Round;
};

const trail = [
  { lag: 2, opacity: 0.24 },
  { lag: 4, opacity: 0.12 },
  { lag: 6, opacity: 0.05 },
];

function FlyingSticker({ frame, round, opacity }: MealRoundProps & { opacity: number }) {
  const state = stickerAt(frame, round);
  const { x, y } = videoStage.plate;
  return (
    <div
      style={{
        ...placedAt(x + state.x, y + state.y, `rotate(${state.rotate}deg) scale(${state.scale})`),
        opacity,
      }}
    >
      <MealSticker
        meal={round.meal}
        size={videoStage.photoSize}
        lift={state.lift}
        sheen={state.sheen}
      />
    </div>
  );
}

function PlateOrPhoto({ frame, round }: MealRoundProps) {
  const state = roundAt(frame, round);
  const { x, y } = videoStage.plate;
  const plateTransform = `translate(${state.plate.x}px, ${state.plate.y}px) rotate(${state.plate.rotate}deg)`;
  if (!state.shot) {
    return (
      <div style={placedAt(x, y, plateTransform)}>
        <MealPhoto meal={round.meal} size={videoStage.photoSize} shape="plate" />
      </div>
    );
  }
  return (
    <div style={{ ...placedAt(x, y, `scale(${state.photo.scale})`), opacity: state.photo.opacity }}>
      <MealPhoto meal={round.meal} size={videoStage.photoSize} shape="photo" />
      <div style={{ position: 'absolute', inset: 0, opacity: Number(frame >= round.lift) }}>
        <StickerSlot meal={round.meal} size={videoStage.photoSize} />
      </div>
    </div>
  );
}

function Stickers({ frame, round }: MealRoundProps) {
  if (frame <= round.shutter) return null;
  return (
    <>
      {trail.map((ghost) => (
        <FlyingSticker
          key={ghost.lag}
          frame={frame - ghost.lag}
          round={round}
          opacity={ghost.opacity * Number(frame > round.launch)}
        />
      ))}
      <FlyingSticker frame={frame} round={round} opacity={1} />
    </>
  );
}

export function MealRound({ frame, round }: MealRoundProps) {
  const state = roundAt(frame, round);
  if (!state.visible) return null;
  return (
    <AbsoluteFill>
      <PlateOrPhoto frame={frame} round={round} />
      <div style={placedAt(videoStage.plate.x, videoStage.plate.y)}>
        <Viewfinder size={videoStage.viewfinder} {...state.finder} />
      </div>
      <Stickers frame={frame} round={round} />
    </AbsoluteFill>
  );
}
