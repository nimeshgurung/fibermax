import { SetMax, span, type MaxMove } from '../../shared/film';
import { NEVER, Overlay } from '../../shared/storybook';

type MaxStep = readonly [from: number, move: MaxMove];

type MaxHostProps = {
  steps: readonly MaxStep[];
  frame: number;
  at: { x: number; y: number; size: number };
};

const FADE = 5;

export function MaxHost({ steps, frame, at }: MaxHostProps) {
  return (
    <Overlay>
      {steps.map(([from, move], order) => {
        const until = steps.at(order + 1)?.[0] ?? NEVER;
        if (frame < from || frame >= until + FADE) return null;
        return (
          <div
            key={`${move}@${from}`}
            style={{ opacity: order === 0 ? 1 : span(frame, from, from + FADE) }}
          >
            <SetMax move={move} frame={frame - from} at={at} />
          </div>
        );
      })}
    </Overlay>
  );
}
