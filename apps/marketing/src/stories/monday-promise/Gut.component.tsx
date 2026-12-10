import { lerp, type PaletteName } from '@fibermax/design-system/tokens';
import { brandColors } from '../../shared/brand';
import {
  Crowd,
  FoodRain,
  GutRoom,
  MaxActor,
  setColors,
  span,
  type MaxMove,
} from '../../shared/film';
import { videoFormat } from '../../shared/format';
import { Calendar } from './Calendar.component';
import { Fries } from './Fries.component';
import { cast, gutDrops, gutFries, montageX, mood } from './gut-cast.utils';
import { beats } from './timeline.data';

type GutProps = { frame: number; palette: PaletteName; move: MaxMove };

const PHASE = 22;
const members = cast();
const drops = gutDrops();
const fries = gutFries();

function maxX(frame: number): number {
  const [start, stop] = beats.montage;
  if (frame < start || frame >= stop) return 540;
  const phase = Math.floor((frame - start) / PHASE);
  const from = phase === 0 ? 540 : montageX(phase - 1);
  return lerp(
    from,
    montageX(phase),
    span(frame, start + phase * PHASE, start + phase * PHASE + 10),
  );
}

function Badge({ frame, palette }: { frame: number; palette: PaletteName }) {
  const [start, stop] = beats.montage;
  if (frame < start || frame >= stop) return null;
  const phase = Math.floor((frame - start) / PHASE);
  const day = phase % 2 === 0 ? 'MON' : 'WED';
  const prev = phase % 2 === 0 ? 'WED' : 'MON';
  const flip = span(frame, start + phase * PHASE, start + phase * PHASE + 8);
  const look = {
    c: setColors(palette),
    accent: brandColors(1, palette).deep,
    x: 820,
    y: 470,
    scale: 0.6,
  };
  return (
    <svg
      width={videoFormat.width}
      height={videoFormat.height}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Calendar day={day} prev={prev} flip={flip} look={look} />
    </svg>
  );
}

export function Gut({ frame, palette, move }: GutProps) {
  const feel = mood(frame);
  const { height } = videoFormat;
  const cheer = move === 'cheer' || move === 'conduct' ? 0.5 + feel * 0.5 : 0;
  return (
    <GutRoom mood={feel} palette={palette} frame={frame}>
      <Crowd
        members={members}
        frame={frame}
        mood={feel}
        palette={palette}
        cheer={cheer}
        sleepy={feel < 0.2 ? 0.3 : 0}
      />
      <Fries fries={fries} frame={frame} />
      <FoodRain drops={drops} frame={frame} palette={palette} size={130} />
      <MaxActor
        move={move}
        frame={frame}
        at={{ x: maxX(frame), y: height - 70, size: 580 }}
        palette={palette}
      />
      <Badge frame={frame} palette={palette} />
    </GutRoom>
  );
}
