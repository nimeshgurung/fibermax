import { lerp, type PaletteName } from '@fibermax/design-system/tokens';
import { AbsoluteFill, Img, interpolate, staticFile } from 'remotion';
import {
  Falling,
  FallingBlurs,
  SetMax,
  Stage,
  span,
  type MaxMove,
  type Shot,
} from '../../shared/film';
import { arriving, crumbs, feast } from './food.data';
import { Guests } from './Guests.component';
import { tableHead } from './gut-set.data';
import { beats } from './timeline.data';

type GutProps = { frame: number; palette: PaletteName };

const MAX_SIZE = 420;
const plate = { position: 'absolute', inset: 0, width: '100%', height: '100%' } as const;

const smooth = (t: number) => t * t * (3 - 2 * t);

function gutShot(frame: number): Shot {
  if (frame < beats.feast) {
    const t = smooth(span(frame, beats.dive[0], beats.tote, (x) => x));
    return { x: lerp(540, 520, t), y: lerp(940, 1010, t), zoom: lerp(1.06, 1.24, t) };
  }
  const keys = [beats.feast, beats.glow + 10, beats.join + 50, beats.after];
  const at = (values: number[]) =>
    interpolate(frame, keys, values, { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return {
    x: at([560, 560, 590, 560]),
    y: at([1030, 1020, 930, 950]),
    zoom: at([1.34, 1.3, 1.1, 1.15]),
  };
}

const SLUMP = beats.dive[0] + 90;
const CHEER = beats.dive[0] + 270;

function maxAct(frame: number): { move: MaxMove; frame: number } {
  if (frame < SLUMP) return { move: 'waitHopeful', frame: frame - beats.dive[0] };
  if (frame < beats.tote) return { move: 'bow', frame: frame - SLUMP };
  if (frame < CHEER) return { move: 'waitHopeful', frame: frame - beats.dive[0] };
  if (frame < beats.join) return { move: 'cheer', frame: frame - CHEER };
  return { move: 'dance', frame: frame - beats.join };
}

function grades(glow: number) {
  return {
    max: `brightness(${lerp(0.97, 1.05, glow)}) saturate(${lerp(0.86, 1.02, glow)}) contrast(0.96) sepia(${lerp(0.04, 0.14, glow)}) blur(0.5px)`,
    guests: `brightness(${lerp(0.98, 1.06, glow)}) sepia(${lerp(0, 0.12, glow)})`,
  };
}

export function Gut({ frame, palette }: GutProps) {
  const glow = span(frame, beats.glow, beats.glow + 34);
  const twinkle = 0.96 + 0.04 * Math.sin(frame / 3.1) * Math.sin(frame / 7.3);
  const grade = grades(glow);
  const act = maxAct(frame);
  return (
    <AbsoluteFill>
      <FallingBlurs />
      <Stage shot={gutShot(frame)} frame={frame} shake={0.5}>
        <Img src={staticFile('films/never-alone/gut-empty.jpg')} style={plate} />
        {glow > 0 ? (
          <Img
            src={staticFile('films/never-alone/gut-lit.jpg')}
            style={{ ...plate, opacity: glow * twinkle }}
          />
        ) : null}
        <Guests frame={frame} grade={grade.guests} side={1} />
        <Falling items={crumbs} frame={frame} />
        <Falling items={feast} frame={frame} />
        <Guests frame={frame} grade={grade.guests} side={-1} />
        <SetMax
          move={act.move}
          frame={act.frame}
          at={{ ...tableHead, size: MAX_SIZE }}
          palette={palette}
          grade={grade.max}
        />
        <Falling items={arriving} frame={frame} />
      </Stage>
    </AbsoluteFill>
  );
}
