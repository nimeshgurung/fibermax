import { span } from '../../shared/film';
import { floorView, steady, viewBetween } from '../../shared/storybook';
import { Tableau } from '../../shared/two-tables';
import { fronts, girl, sam, sets } from './art.data';
import { beats } from './timeline.data';

const push = (from: number, to: number, frame: number, length: number) =>
  viewBetween(floorView(from), floorView(to), span(frame, 0, length, steady));

const SWALLOW = 36;
const BLINKS = [30, 42, 62] as const;
const TASTE = 40;

export function Leftovers({ frame }: { frame: number }) {
  return (
    <Tableau
      view={push(0.93, 0.985, frame, beats.crust)}
      {...sets.kitchen}
      frame={frame}
      actors={[
        {
          id: 'girl',
          poses: [
            { art: girl.munch, from: 0 },
            { art: girl.chew, from: SWALLOW + 14 },
          ],
        },
        {
          id: 'sam',
          poses: [
            { art: sam.bite, from: 0 },
            { art: sam.chew, from: SWALLOW },
          ],
        },
      ]}
      front={[{ art: fronts.kitchen, from: 0 }]}
    />
  );
}

export function TwoJars({ frame }: { frame: number }) {
  const [shut, open, shutAgain] = BLINKS;
  return (
    <Tableau
      view={push(0.9, 0.95, frame, beats.table - beats.night)}
      {...sets.night}
      frame={frame}
      actors={[
        {
          id: 'sam',
          poses: [
            { art: sam.spoon, from: 0 },
            { art: sam.blink, from: shut, fade: 5 },
            { art: sam.spoon, from: open, fade: 5 },
            { art: sam.blink, from: shutAgain, fade: 5 },
          ],
        },
      ]}
      front={[
        { art: fronts.night, from: 0 },
        { art: fronts.nightBlink, from: shut, fade: 5 },
        { art: fronts.night, from: open, fade: 5 },
        { art: fronts.nightBlink, from: shutAgain, fade: 5 },
      ]}
    />
  );
}

export function SittingDown({ frame }: { frame: number }) {
  return (
    <Tableau
      view={push(0.92, 0.97, frame, beats.feast - beats.table)}
      {...sets.table}
      frame={frame}
      actors={[
        {
          id: 'girl',
          poses: [
            { art: girl.laugh, from: 0 },
            { art: girl.smile, from: TASTE },
          ],
        },
        {
          id: 'sam',
          poses: [
            { art: sam.laugh, from: 0 },
            { art: sam.taste, from: TASTE },
          ],
        },
      ]}
      front={[{ art: fronts.table, from: 0 }]}
    />
  );
}
