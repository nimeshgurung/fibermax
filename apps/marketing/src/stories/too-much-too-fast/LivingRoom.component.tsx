import { span } from '../../shared/film';
import { floorView, steady, viewBetween } from '../../shared/storybook';
import { Tableau } from '../../shared/two-tables';
import { fronts, jordan, sets } from './art.data';
import { beats } from './timeline.data';

const PEEK = 44;
const NEAR = floorView(0.985);
const front = [{ art: fronts.sofa, from: 0 }];

export function TooMuchSalad({ frame }: { frame: number }) {
  return (
    <Tableau
      view={viewBetween(floorView(0.93), NEAR, span(frame, 0, beats.avalanche, steady))}
      {...sets.sofa}
      frame={frame}
      actors={[
        {
          id: 'jordan',
          breath: 0.004,
          poses: [
            { art: jordan.wince, from: 0 },
            { art: jordan.peek, from: PEEK },
          ],
        },
      ]}
      front={front}
    />
  );
}

export function ReachesForThePhone({ frame }: { frame: number }) {
  return (
    <Tableau
      view={viewBetween(NEAR, floorView(1, 690), span(frame, 0, beats.app - beats.phone, steady))}
      {...sets.sofa}
      frame={frame}
      actors={[{ id: 'jordan', breath: 0.004, poses: [{ art: jordan.phone, from: 0 }] }]}
      front={front}
    />
  );
}
