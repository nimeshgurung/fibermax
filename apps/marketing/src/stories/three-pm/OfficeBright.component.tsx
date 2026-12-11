import { easeIn, span } from '../../shared/film';
import {
  bump,
  floorView,
  Poses,
  Room,
  settle,
  storybookColors,
  sway,
  viewBetween,
} from '../../shared/storybook';
import { priya, priyaSpots, sets } from './art.data';
import { MaxHost } from './MaxHost.component';
import { Steam } from './Steam.component';
import { DESK_PUSH } from './timeline.data';

const WIDE = floorView(0.86, 640, 50);
const DESK = { x: 822, y: 1010, zoom: 1.22 };
const LAUGH = 26;
const LAND = DESK_PUSH + 14;
const FALL = 9;
const TINY = { x: 952, y: 1172, size: 150 };
const SOUP = { x: 924, y: 1186 };

export function OfficeBright({ frame }: { frame: number }) {
  const laugh = span(frame, LAUGH, LAUGH + 6);
  const giggle =
    laugh * Math.abs(sway(frame - LAUGH, 3.2)) * (1 - span(frame, LAUGH + 30, LAUGH + 50));
  const fall = 1 - span(frame, LAND - FALL, LAND, easeIn);
  return (
    <Room
      view={viewBetween(WIDE, DESK, span(frame, DESK_PUSH, DESK_PUSH + 30, settle))}
      back={sets.officeBright}
      wall={storybookColors.orchid}
    >
      <Steam x={SOUP.x} y={SOUP.y} frame={frame} strength={0.5} />
      <MaxHost
        steps={[
          [LAND - FALL, 'idle'],
          [LAND + 1, 'hop'],
        ]}
        frame={frame}
        at={{ ...TINY, y: TINY.y - 520 * fall }}
      />
      <Poses
        poses={[
          { art: priya.smile, from: 0 },
          { art: priya.laugh, from: LAUGH, fade: 5 },
        ]}
        frame={frame}
        at={{
          ...priyaSpots.bright,
          y: priyaSpots.bright.y - 8 * giggle,
          sy: 1 + 0.012 * bump(frame, LAUGH, 10) + 0.004 * sway(frame, 12),
        }}
      />
    </Room>
  );
}
