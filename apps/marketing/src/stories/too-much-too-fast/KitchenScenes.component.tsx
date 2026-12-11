import { span } from '../../shared/film';
import { floorView, Room, settle, steady, viewBetween } from '../../shared/storybook';
import { Dropped, Tableau, TinyMax, Wisps } from '../../shared/two-tables';
import { friends, fronts, jordan, props, sets } from './art.data';
import { beats, CHILLI_PUSH, days } from './timeline.data';

const LANDS_AFTER = 8;
const helpings = [
  { id: 'chickpeas', art: props.chickpeas, spot: { x: 400, y: 1652, scale: 0.62 } },
  { id: 'pear', art: props.pear, spot: { x: 672, y: 1640, scale: 0.52 } },
  { id: 'oats', art: props.oats, spot: { x: 915, y: 1656, scale: 0.64 } },
] as const;

export function SmallBowls({ frame }: { frame: number }) {
  const length = beats.counter - beats.bowls;
  return (
    <Room
      view={viewBetween(floorView(1.18), floorView(1.24), span(frame, 0, length, steady))}
      {...sets.closeup}
    >
      {helpings.map((helping, order) => (
        <Dropped
          key={helping.id}
          art={helping.art}
          frame={frame}
          lands={(days[order]?.at ?? 0) + LANDS_AFTER}
          spot={helping.spot}
          squash={0.07}
        />
      ))}
    </Room>
  );
}

const BITE = 36;

export function AtTheCounter({ frame }: { frame: number }) {
  const length = beats.friends - beats.counter;
  return (
    <Tableau
      view={viewBetween(floorView(0.92), floorView(0.97), span(frame, 0, length, steady))}
      {...sets.counter}
      frame={frame}
      actors={[
        {
          id: 'jordan',
          poses: [
            { art: jordan.shrug, from: 0 },
            { art: jordan.bite, from: BITE },
          ],
        },
      ]}
      front={[{ art: fronts.counter, from: 0 }]}
    />
  );
}

const TASTE = 44;
const WIDE = floorView(0.9);
const CLOSER = floorView(0.94);
const POT = floorView(0.98, 628);
const TINY = { x: 980, y: 1548, size: 160 };
const ALONG_THE_COUNTER = { x: 300, y: -70 };
const STEAM = { x: 612, y: 1352 };

export function ChilliForFriends({ frame }: { frame: number }) {
  const closing = viewBetween(WIDE, CLOSER, span(frame, 0, CHILLI_PUSH, steady));
  return (
    <Tableau
      view={viewBetween(closing, POT, span(frame, CHILLI_PUSH, CHILLI_PUSH + 30, settle))}
      {...sets.chilli}
      frame={frame}
      actors={[
        {
          id: 'friends',
          breath: 0.002,
          poses: [
            { art: friends.stir, from: 0 },
            { art: friends.taste, from: TASTE },
          ],
        },
      ]}
      front={[
        { art: fronts.chilli, from: 0 },
        { art: fronts.chilliTaste, from: TASTE },
      ]}
    >
      <Wisps {...STEAM} frame={frame} strength={0.7} reach={130} />
      <TinyMax frame={frame} lands={CHILLI_PUSH + 14} spot={TINY} from={ALONG_THE_COUNTER} />
    </Tableau>
  );
}
