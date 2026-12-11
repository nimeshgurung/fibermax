import { SetMax, span, type MaxMove } from '../film';

type MaxCue = readonly [from: number, move: MaxMove];

type MaxMovesProps = {
  cues: readonly MaxCue[];
  frame: number;
  at: { x: number; y: number; size: number };
};

const BLEND = 5;

export function MaxMoves({ cues, frame, at }: MaxMovesProps) {
  const playing = cues.flatMap(([from, move], order) => {
    const next = cues.at(order + 1)?.[0];
    const over = next !== undefined && frame >= next + BLEND;
    return frame < from || over
      ? []
      : [{ from, move, opacity: order ? span(frame, from, from + BLEND) : 1 }];
  });
  return (
    <>
      {playing.map(({ from, move, opacity }) => (
        <div key={from} style={{ opacity }}>
          <SetMax move={move} frame={frame - from} at={at} palette="calmBlue" />
        </div>
      ))}
    </>
  );
}
