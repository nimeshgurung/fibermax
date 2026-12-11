import { fixedColors, stickerColors } from '@fibermax/design-system/tokens';
import { span } from '../../shared/film';
import { floorView, settle, steady, viewBetween } from '../../shared/storybook';
import { Dropped, Tableau, TinyMax } from '../../shared/two-tables';
import { chris, fronts, props, sets } from './art.data';
import { BeanDrips, HumNotes } from './KitchenDetails.component';
import { FridgeNote, type NotePaper } from './FridgeNote.component';
import { beats, notes, THURSDAY_PUSH } from './timeline.data';

const FRIDGE_PAPER: NotePaper = { x: 1114, y: 976, width: 237, turn: -4, size: 60, hand: 'marker' };
const STICKY: NotePaper = { x: 1215, y: 782, width: 100, turn: -3, size: 34, hand: 'pen' };
const STILL_FACE = 0.002;
const TOAST_TOP = 1414;
const HAND_TO_TOAST = 128;
const TINY_SPOT = { x: 228, y: 1502, size: 130 };
const SECOND_SPOON = 100;
const AT_THE_TABLE = { x: 560, y: 1060, zoom: 1.12 };

const berries = [
  { id: 'first', art: props.raspberry, lands: 28, x: 318 },
  { id: 'second', art: props.blueberry, lands: 33, x: 360 },
  { id: 'third', art: props.raspberry, lands: 38, x: 392 },
  { id: 'fourth', art: props.blueberry, lands: 80, x: 334 },
  { id: 'fifth', art: props.raspberry, lands: 85, x: 300 },
] as const;

const push = (from: number, to: number, x: readonly [number, number], amount: number) =>
  viewBetween(floorView(from, x[0]), floorView(to, x[1]), amount);

function addOneThing(frame: number, from: number) {
  return (
    <FridgeNote
      lines={notes.later}
      paper={STICKY}
      ink={stickerColors.ink}
      writing={{ frame, from }}
    />
  );
}

export function MondayNote({ frame }: { frame: number }) {
  return (
    <Tableau
      view={push(1.05, 0.97, [820, 720], span(frame, 0, beats.night, steady))}
      {...sets.monday}
      frame={frame}
      actors={[
        {
          id: 'chris',
          breath: 0.004,
          poses: [
            { art: chris.present, from: 0 },
            { art: chris.nod, from: 22, fade: 4 },
          ],
        },
      ]}
    >
      <FridgeNote
        lines={notes.monday}
        paper={FRIDGE_PAPER}
        ink={fixedColors.plantRed}
        writing={{ frame, from: 2 }}
      />
    </Tableau>
  );
}

export function ThursdayNight({ frame }: { frame: number }) {
  return (
    <Tableau
      view={push(0.95, 0.99, [640, 660], span(frame, 0, beats.asleep - beats.night, steady))}
      {...sets.night}
      frame={frame}
      actors={[
        {
          id: 'chris',
          breath: STILL_FACE,
          poses: [
            { art: chris.bite, from: 0 },
            { art: chris.glance, from: 28 },
          ],
        },
      ]}
      front={[{ art: fronts.night, from: 0 }]}
    />
  );
}

export function AddingBerries({ frame }: { frame: number }) {
  return (
    <Tableau
      view={push(0.94, 0.98, [720, 740], span(frame, 0, beats.oneThing - beats.berries, steady))}
      {...sets.berries}
      frame={frame}
      actors={[
        {
          id: 'chris',
          breath: STILL_FACE,
          poses: [
            { art: chris.pick, from: 0 },
            { art: chris.drop, from: 18, fade: 4 },
            { art: chris.pick, from: 52, fade: 4 },
            { art: chris.drop, from: 68, fade: 4 },
          ],
        },
      ]}
      front={[{ art: fronts.berries, from: 0 }]}
    >
      {addOneThing(frame, -40)}
      {berries.map((berry) => (
        <Dropped
          key={berry.id}
          art={berry.art}
          frame={frame}
          lands={berry.lands}
          spot={{ x: berry.x, y: TOAST_TOP, scale: 0.11 }}
          height={HAND_TO_TOAST}
          squash={0.2}
        />
      ))}
    </Tableau>
  );
}

export function StillGoing({ frame }: { frame: number }) {
  const length = beats.end - beats.thursday;
  return (
    <Tableau
      view={viewBetween(
        push(0.94, 0.97, [720, 730], span(frame, 0, THURSDAY_PUSH, steady)),
        AT_THE_TABLE,
        span(frame, THURSDAY_PUSH, THURSDAY_PUSH + 30, settle),
      )}
      {...sets.thursday}
      frame={frame}
      actors={[
        {
          id: 'chris',
          breath: STILL_FACE,
          poses: [
            { art: chris.spoon, from: 0 },
            { art: chris.hum, from: 36, fade: 4 },
            { art: chris.spoon, from: SECOND_SPOON, fade: 4 },
            { art: chris.hum, from: SECOND_SPOON + 36, fade: 4 },
          ],
        },
      ]}
      front={[{ art: fronts.thursday, from: 0 }]}
    >
      {addOneThing(frame, -40)}
      <BeanDrips frame={frame} />
      <BeanDrips frame={frame - SECOND_SPOON} />
      <HumNotes frame={frame} from={44} />
      {frame < length ? (
        <TinyMax frame={frame} lands={THURSDAY_PUSH + 14} spot={TINY_SPOT} />
      ) : null}
    </Tableau>
  );
}
