import { Sticker } from '../../shared/film';
import { worries } from './timeline.data';

type WorryChipsProps = { frame: number; until: number };

const LEFT = 654;
const TOP = 646;
const STEP = 96;

export function WorryChips({ frame, until }: WorryChipsProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: LEFT,
        top: TOP,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
      }}
    >
      {worries.map((worry, order) => (
        <div key={worry.text} style={{ position: 'absolute', left: order * 14, top: order * STEP }}>
          <Sticker
            tone={worry.tone}
            look="pill"
            turn={worry.turn}
            frame={frame}
            window={[worry.at, until]}
          >
            {worry.text}
          </Sticker>
        </div>
      ))}
    </div>
  );
}
