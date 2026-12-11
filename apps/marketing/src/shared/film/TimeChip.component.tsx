import { Sticker } from './Sticker.component';

export type ClockStep = readonly [frame: number, text: string];

type TimeChipProps = {
  steps: readonly ClockStep[];
  frame: number;
  window: readonly [number, number];
  top?: number;
};

export function TimeChip({ steps, frame, window, top = 234 }: TimeChipProps) {
  const [from, to] = window;
  if (frame < from || frame >= to) return null;
  const text = steps.reduce((now, [at, label]) => (frame >= at ? label : now), '');
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <Sticker tone="yellow" look="chip" turn={-4} frame={frame} window={window}>
        {text}
      </Sticker>
    </div>
  );
}
