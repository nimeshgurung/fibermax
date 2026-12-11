import { span } from '../../shared/film';
import { floorView, settle, Shadow, steady, viewBetween, type Art } from '../../shared/storybook';
import { Tableau, TinyMax } from '../../shared/two-tables';
import { girl, sam, sets } from './art.data';
import { beats, PARK_PUSH } from './timeline.data';

const YAWN = 12;
const GATE_GROUND = { girl: { x: 301, y: 1562, width: 190 }, sam: { x: 912, y: 1806, width: 400 } };

export function SchoolGate({ frame }: { frame: number }) {
  const length = beats.yawn - beats.gate;
  return (
    <Tableau
      view={viewBetween(floorView(0.9), floorView(0.95, 700), span(frame, 0, length, steady))}
      {...sets.gate}
      frame={frame}
      under={
        <>
          <Shadow {...GATE_GROUND.girl} />
          <Shadow {...GATE_GROUND.sam} />
        </>
      }
      actors={[
        {
          id: 'girl',
          poses: [
            { art: girl.wave, from: 0 },
            { art: girl.waveLow, from: 30 },
          ],
        },
        {
          id: 'sam',
          poses: [
            { art: sam.sleepy, from: 0 },
            { art: sam.yawn, from: YAWN, fade: 6 },
          ],
        },
      ]}
    />
  );
}

const STRIDE = 10;
const PARK = beats.end - beats.park;
const WIDE = floorView(0.9, 620);
const TRACKING = floorView(0.93, 660);
const BENCH = floorView(0.99, 662);
const TINY = { x: 850, y: 1690, size: 184 };
const OVER_THE_BENCH = { x: 330, y: -420 };
const DRIFT = 0.4;
const HEAD_START = 62;
const runners = [
  { id: 'girl', strides: girl.strides, offset: 4, ground: { x: 310, y: 1752 } },
  { id: 'sam', strides: sam.strides, offset: 0, ground: { x: 730, y: 1604 } },
] as const;

const running = (strides: readonly Art[], offset: number) =>
  Array.from({ length: Math.ceil(PARK / STRIDE) + 1 }, (_, step) => ({
    art: strides[step % strides.length] ?? strides[0],
    from: step === 0 ? 0 : step * STRIDE - STRIDE / 2 - offset,
    fade: 1,
  })).filter((pose): pose is { art: Art; from: number; fade: number } => pose.art !== undefined);

const airborne = (frame: number, offset: number) =>
  Math.abs(Math.sin((Math.PI * (frame + offset)) / STRIDE));

export function ParkRun({ frame }: { frame: number }) {
  const tracking = viewBetween(WIDE, TRACKING, span(frame, 0, PARK_PUSH, steady));
  const slide = HEAD_START - DRIFT * frame;
  return (
    <Tableau
      view={viewBetween(tracking, BENCH, span(frame, PARK_PUSH, PARK_PUSH + 30, settle))}
      {...sets.park}
      frame={frame}
      under={runners.map((runner) => (
        <Shadow
          key={runner.id}
          x={runner.ground.x + slide}
          y={runner.ground.y}
          width={190 - 50 * airborne(frame, runner.offset)}
        />
      ))}
      actors={runners.map((runner) => ({
        id: runner.id,
        poses: running(runner.strides, runner.offset),
        breath: 0,
        lift: 16 * airborne(frame, runner.offset),
        slide,
      }))}
    >
      <TinyMax frame={frame} lands={PARK_PUSH + 14} spot={TINY} from={OVER_THE_BENCH} />
    </Tableau>
  );
}
